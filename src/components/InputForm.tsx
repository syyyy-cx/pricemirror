"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Scene } from "@/lib/types";
import SceneSelector from "./SceneSelector";
import LocationPicker from "./LocationPicker";

export default function InputForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [scene, setScene] = useState<Scene | null>(null);
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = name.trim() && price.trim() && scene && province && city;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          price: parseFloat(price),
          scene,
          province,
          city,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "请求失败");
      }

      // 保存到 localStorage 并跳转结果页
      const id = Date.now().toString();
      const record = {
        id,
        name: name.trim(),
        price: parseFloat(price),
        scene,
        province,
        city,
        result: data.data,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(
        "pricemirror_last_result",
        JSON.stringify(record),
      );

      // 保存到历史
      const history = JSON.parse(
        localStorage.getItem("pricemirror_history") || "[]",
      );
      history.unshift(record);
      if (history.length > 50) history.length = 50;
      localStorage.setItem("pricemirror_history", JSON.stringify(history));

      router.push(`/result?id=${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* 商品名称 */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          商品名称
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例：农夫山泉 550ml、创可贴 10片装"
          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          disabled={loading}
        />
      </div>

      {/* 支付价格 */}
      <div>
        <label
          htmlFor="price"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          支付价格（元）
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="例：8"
          className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          disabled={loading}
        />
      </div>

      {/* 场景选择 */}
      <SceneSelector selected={scene} onChange={setScene} />

      {/* 地点选择 */}
      <LocationPicker
        province={province}
        city={city}
        onProvinceChange={setProvince}
        onCityChange={setCity}
      />

      {/* 错误提示 */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {/* 提交按钮 */}
      <button
        type="submit"
        disabled={!canSubmit || loading}
        className={`
          w-full py-3.5 rounded-xl text-base font-semibold transition-all
          ${
            canSubmit && !loading
              ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98] shadow-lg shadow-blue-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            分析中...
          </span>
        ) : (
          "🔍 照一照"
        )}
      </button>
    </form>
  );
}
