import { NextResponse } from "next/server";
import type { JudgeRequest, JudgeResponse } from "@/lib/types";
import { judgePrice } from "@/lib/deepseek";

export async function POST(request: Request): Promise<NextResponse<JudgeResponse>> {
  try {
    const body = (await request.json()) as JudgeRequest;

    // 参数校验
    if (!body.name?.trim()) {
      return NextResponse.json(
        { success: false, error: "请输入商品名称" },
        { status: 400 },
      );
    }
    if (!body.price || body.price <= 0) {
      return NextResponse.json(
        { success: false, error: "请输入有效的价格" },
        { status: 400 },
      );
    }
    if (!body.scene) {
      return NextResponse.json(
        { success: false, error: "请选择购买场景" },
        { status: 400 },
      );
    }
    if (!body.province || !body.city) {
      return NextResponse.json(
        { success: false, error: "请选择所在地" },
        { status: 400 },
      );
    }

    const data = await judgePrice(body);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Judge API error:", error);
    const message =
      error instanceof Error ? error.message : "服务器内部错误";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
