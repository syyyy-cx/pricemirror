"use client";

import type { JudgeResult } from "@/lib/types";
import PriceBar from "./PriceBar";

interface Props {
  result: JudgeResult;
  name: string;
  price: number;
  scene: string;
}

const VERDICT_CONFIG = {
  合理: { icon: "✅", bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-500" },
  偏高: { icon: "⚠️", bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-400" },
  异常: { icon: "🚨", bg: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-500" },
} as const;

export default function ResultCard({ result, name, price, scene }: Props) {
  const config = VERDICT_CONFIG[result.verdict];
  const confidenceColor =
    result.confidence === "高"
      ? "bg-emerald-100 text-emerald-700"
      : result.confidence === "中"
        ? "bg-amber-100 text-amber-700"
        : "bg-gray-100 text-gray-600";

  return (
    <div className="space-y-4">
      {/* 结论卡片 */}
      <div className={`rounded-2xl border ${config.border} ${config.bg} p-5`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{config.icon}</span>
            <div>
              <div className={`text-2xl font-bold ${config.text}`}>
                {result.verdict}
              </div>
              <div className="text-xs text-gray-500">
                置信度 <span className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${confidenceColor}`}>{result.confidence}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">{name}</div>
            <div className="text-lg font-bold text-gray-900">¥{price}</div>
            <div className="text-xs text-gray-400">{scene}</div>
          </div>
        </div>

        {/* 理由 */}
        {result.reason && (
          <div className="text-sm text-gray-600 bg-white/60 rounded-lg px-3 py-2">
            {result.reason}
          </div>
        )}
      </div>

      {/* 价格对比条 */}
      <PriceBar
        currentPrice={price}
        minPrice={result.reasonableRange.min}
        maxPrice={result.reasonableRange.max}
        verdict={result.verdict}
      />

      {/* 场景基线 */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="text-sm font-medium text-gray-700 mb-3">
          📊 场景价格参考
        </div>
        <div className="space-y-2">
          {Object.entries(result.sceneBaseline).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-500">{key}</span>
              <span className="font-medium text-gray-800">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 建议 */}
      {result.advice && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="text-sm font-medium text-blue-700 mb-1">
            💡 建议
          </div>
          <div className="text-sm text-blue-600">{result.advice}</div>
        </div>
      )}
    </div>
  );
}
