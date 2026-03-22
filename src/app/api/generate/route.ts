import { NextRequest, NextResponse } from "next/server";
import { generateViralHeadlines } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { articleTopic, platform, contentType, tone } = await req.json();
    if (!articleTopic) return NextResponse.json({ error: "Article topic is required." }, { status: 400 });
    const result = await generateViralHeadlines({
      articleTopic, platform: platform || "LinkedIn",
      contentType: contentType || "Listicle", tone: tone || "Professional",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
