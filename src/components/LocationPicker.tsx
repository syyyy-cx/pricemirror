"use client";

import { useState } from "react";
import { PROVINCES, getCitiesByProvince } from "@/lib/location-data";

interface Props {
  province: string;
  city: string;
  onProvinceChange: (p: string) => void;
  onCityChange: (c: string) => void;
}

export default function LocationPicker({
  province,
  city,
  onProvinceChange,
  onCityChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const cities = getCitiesByProvince(province);

  const handleProvinceSelect = (name: string) => {
    onProvinceChange(name);
    onCityChange(""); // 重置城市
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        所在地
      </label>

      <div className="relative">
        {/* 触发按钮 */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-gray-300 transition-colors"
        >
          <span>
            {province ? (
              city ? (
                <>
                  {province} · {city}
                </>
              ) : (
                province + " （请选择城市）"
              )
            ) : (
              <span className="text-gray-400">点击选择省份</span>
            )}
          </span>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* 下拉面板 */}
        {open && (
          <>
            {/* 遮罩 */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setOpen(false)}
            />

            <div className="absolute z-20 mt-1 left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl max-h-80 overflow-hidden flex">
              {/* 省份列表 */}
              <div className="w-1/2 overflow-y-auto border-r border-gray-100">
                {PROVINCES.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handleProvinceSelect(p.name)}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                      province === p.name
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              {/* 城市列表 */}
              <div className="w-1/2 overflow-y-auto">
                {province ? (
                  cities.length > 0 ? (
                    cities.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          onCityChange(c.name);
                          setOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                          city === c.name
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-sm text-gray-400">
                      暂无城市数据
                    </div>
                  )
                ) : (
                  <div className="p-3 text-sm text-gray-400">
                    请先选择省份
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
