// ============================================================
// localStorage 操作封装
// ============================================================

import type { QueryRecord, PriceReport } from "./types";

const HISTORY_KEY = "pricemirror_history";
const REPORTS_KEY = "pricemirror_reports";
const MAX_HISTORY = 50;

/** 获取查询历史 */
export function getHistory(): QueryRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as QueryRecord[]) : [];
  } catch {
    return [];
  }
}

/** 保存一条查询记录 */
export function saveHistory(record: QueryRecord): void {
  if (typeof window === "undefined") return;
  const history = getHistory();
  history.unshift(record);
  // 只保留最近 MAX_HISTORY 条
  if (history.length > MAX_HISTORY) {
    history.length = MAX_HISTORY;
  }
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

/** 清空历史 */
export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
}

/** 获取用户上报记录 */
export function getReports(): PriceReport[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    return raw ? (JSON.parse(raw) as PriceReport[]) : [];
  } catch {
    return [];
  }
}

/** 保存一条用户上报 */
export function saveReport(report: PriceReport): void {
  if (typeof window === "undefined") return;
  const reports = getReports();
  reports.unshift(report);
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}
