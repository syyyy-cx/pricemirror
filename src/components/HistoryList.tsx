"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { QueryRecord } from "@/lib/types";
import { SCENE_ICONS } from "@/lib/types";

const VERDICT_COLORS: Record<string, string> = {
  合理: "text-emerald-600 bg-emerald-50",
  偏高: "text-amber-600 bg-amber-50",
  异常: "text-red-600 bg-red-50",
};

export default function HistoryList() {
  const [records, setRecords] = useState<QueryRecord[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("pricemirror_history");
    if (raw) {
      try {
        setRecords(JSON.parse(raw).slice(0, 10));
      } catch {
        // ignore
      }
    }
  }, []);

  if (records.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-500">最近查询</h3>
        {records.length > 5 && (
          <Link
            href="/history"
            className="text-xs text-blue-600 hover:text-blue-700"
          >
            查看全部
          </Link>
        )}
      </div>

      <div className="space-y-2">
        {records.map((record) => (
          <Link
            key={record.id}
            href={{
              pathname: "/result",
              query: { id: record.id },
            }}
            className="block"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 hover:shadow-sm transition-all">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-lg flex-shrink-0">
                  {SCENE_ICONS[record.scene]}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">
                    {record.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {record.scene} · {record.province} {record.city}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-sm font-bold text-gray-700">
                  ¥{record.price}
                </span>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    VERDICT_COLORS[record.result.verdict] || ""
                  }`}
                >
                  {record.result.verdict}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
