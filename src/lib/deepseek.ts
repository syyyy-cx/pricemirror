// ============================================================
// DeepSeek API 封装 (仅服务端使用)
// ============================================================

import type { JudgeResult, JudgeRequest } from "./types";

const DEEPSEEK_API = "https://api.deepseek.com/v1/chat/completions";

/** 构建 prompt */
function buildPrompt(req: JudgeRequest): string {
  return `你是一位熟悉中国各地消费水平的消费品价格专家。请分析以下购买价格是否合理。

商品名称：${req.name}
支付价格：${req.price} 元
购买场景：${req.scene}
所在位置：${req.province} ${req.city}

请根据该地区该场景下常见的市场价格进行分析，输出严格的 JSON（不要 markdown 代码块标记）：

{
  "verdict": "合理" | "偏高" | "异常",
  "confidence": "高" | "中" | "低",
  "reasonableRange": { "min": 数字, "max": 数字 },
  "reason": "判断理由（30字以内）",
  "advice": "给用户的行动建议（20字以内）",
  "sceneBaseline": {
    "${req.scene}": "该场景典型价格区间",
    "一般市场价": "普通购买渠道的参考价格"
  },
  "marketPrice": "一句话描述该场景的市场行情"
}`;
}

/** 调用 DeepSeek 进行价格判断 */
export async function judgePrice(
  req: JudgeRequest,
): Promise<JudgeResult> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error("DEEPSEEK_API_KEY 未配置");
  }

  const res = await fetch(DEEPSEEK_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "你是一位中国消费品价格专家。你熟悉全国各地各类消费场景的价格水平。请基于你的知识给出价格判断。只输出 JSON，不要附加任何其他内容。",
        },
        {
          role: "user",
          content: buildPrompt(req),
        },
      ],
      temperature: 0.3,
      max_tokens: 1024,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "未知错误");
    throw new Error(`DeepSeek API 错误 (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("DeepSeek 返回为空");
  }

  // 清理可能带有的 markdown 代码块标记
  const cleaned = content
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const parsed = JSON.parse(cleaned) as JudgeResult;

  // 基本校验
  if (!parsed.verdict || !parsed.reasonableRange || !parsed.reason) {
    throw new Error("DeepSeek 返回格式异常");
  }

  return parsed;
}
