"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import ResultCard from "@/components/ResultCard";
import type { QueryRecord } from "@/lib/types";
import { saveReport } from "@/lib/storage";

/** 实际内容组件（使用 useSearchParams，需要 Suspense 包裹） */
function ResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [record, setRecord] = useState<QueryRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [reported, setReported] = useState(false);

  useEffect(() => {
    const id = searchParams.get("id");
    if (!id) {
      router.replace("/");
      return;
    }

    const raw = localStorage.getItem("pricemirror_history");
    if (raw) {
      try {
        const history: QueryRecord[] = JSON.parse(raw);
        const found = history.find((r) => r.id === id);
        if (found) {
          setRecord(found);
        } else {
          const last = localStorage.getItem("pricemirror_last_result");
          if (last) {
            const parsed = JSON.parse(last) as QueryRecord;
            if (parsed.id === id) {
              setRecord(parsed);
            }
          }
        }
      } catch {
        // ignore
      }
    }
    setLoading(false);
  }, [searchParams, router]);

  const handleReport = () => {
    if (!record || reported) return;
    saveReport({
      name: record.name,
      price: record.price,
      scene: record.scene,
      province: record.province,
      city: record.city,
      createdAt: new Date().toISOString(),
    });
    setReported(true);
  };

  if (loading) {
    return (
      <main className="max-w-lg mx-auto px-4 pt-20 text-center">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-sm text-gray-400">加载中...</p>
      </main>
    );
  }

  if (!record) {
    return (
      <main className="max-w-lg mx-auto px-4 pt-20 text-center">
        <p className="text-gray-400">未找到查询记录</p>
        <Link
          href="/"
          className="inline-block mt-4 text-blue-600 hover:text-blue-700"
        >
          ← 返回首页
        </Link>
      </main>
    );
  }

  const diffPercent =
    record.price > record.result.reasonableRange.max
      ? Math.round(
          ((record.price - record.result.reasonableRange.max) /
            record.result.reasonableRange.max) *
            100,
        )
      : 0;

  return (
    <main className="max-w-lg mx-auto px-4 pt-4 pb-20">
      {/* 返回 */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-4"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        再查一个
      </Link>

      <div className="animate-fade-in">
        <ResultCard
          result={record.result}
          name={record.name}
          price={record.price}
          scene={record.scene}
        />

        {/* 动作按钮 */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={handleReport}
            disabled={reported}
            className={`
              flex-1 py-2.5 rounded-xl text-sm font-medium transition-all
              ${
                reported
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }
            `}
          >
            {reported ? "✅ 已上报" : "📤 我来上报"}
          </button>
          <button
            onClick={() => {
              const text = `我在 ${record.scene} 买了 ${record.name}，花了 ¥${record.price}。价镜判断：${record.result.verdict}（合理区间 ¥${record.result.reasonableRange.min}-${record.result.reasonableRange.max}）。你也来试试：`;
              if (navigator.share) {
                navigator.share({ title: "价镜", text });
              } else {
                navigator.clipboard.writeText(text);
                alert("已复制到剪贴板");
              }
            }}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all"
          >
            📋 分享结果
          </button>
        </div>

        {/* 溢价详情 */}
        {diffPercent > 0 && (
          <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50 p-4">
            <div className="text-sm text-orange-700">
              相比市场合理价，你多付了约 <strong>{diffPercent}%</strong>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

/** 结果页（用 Suspense 包裹 useSearchParams 的组件） */
export default function ResultPage() {
  return (
    <>
      <Header />
      <Suspense
        fallback={
          <main className="max-w-lg mx-auto px-4 pt-20 text-center">
            <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto" />
            <p className="mt-4 text-sm text-gray-400">加载中...</p>
          </main>
        }
      >
        <ResultContent />
      </Suspense>
    </>
  );
}
