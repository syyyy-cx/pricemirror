// ============================================================
// 价镜 (PriceMirror) — 类型定义
// ============================================================

/** 购买场景 */
export type Scene =
  | "超市"
  | "外卖"
  | "药店"
  | "景区"
  | "菜市场"
  | "餐馆";

/** 场景列表（展示用） */
export const SCENES: Scene[] = [
  "超市",
  "外卖",
  "药店",
  "景区",
  "菜市场",
  "餐馆",
];

/** 场景图标映射 */
export const SCENE_ICONS: Record<Scene, string> = {
  超市: "🛒",
  外卖: "🛵",
  药店: "💊",
  景区: "🏔️",
  菜市场: "🥬",
  餐馆: "🍽️",
};

/** 判断结论 */
export type Verdict = "合理" | "偏高" | "异常";

/** 判断置信度 */
export type Confidence = "高" | "中" | "低";

/** API 返回的完整判断结果 */
export interface JudgeResult {
  verdict: Verdict;
  confidence: Confidence;
  reasonableRange: { min: number; max: number };
  reason: string;
  advice: string;
  sceneBaseline: Record<string, string>;
  marketPrice: string;
}

/** 用户查询记录（存储到 localStorage） */
export interface QueryRecord {
  id: string;
  name: string;
  price: number;
  scene: Scene;
  province: string;
  city: string;
  result: JudgeResult;
  createdAt: string;
}

/** 用户价格上报 */
export interface PriceReport {
  name: string;
  price: number;
  scene: Scene;
  province: string;
  city: string;
  note?: string;
  createdAt: string;
}

/** Judge API 请求体 */
export interface JudgeRequest {
  name: string;
  price: number;
  scene: Scene;
  province: string;
  city: string;
}

/** Judge API 响应体 */
export interface JudgeResponse {
  success: boolean;
  data?: JudgeResult;
  error?: string;
}
