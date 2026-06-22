import { NextResponse } from "next/server";
import { generateEmail } from "@/lib/ai/providers";
import type { EmailLength, EmailTone } from "@/lib/ai/types";

const tones: EmailTone[] = ["professional", "friendly", "persuasive", "casual", "formal", "supportive"];
const lengths: EmailLength[] = ["short", "medium", "long"];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic = String(body.topic || "").trim();
    const tone = String(body.tone || "professional") as EmailTone;
    const length = String(body.length || "medium") as EmailLength;

    if (!topic || topic.length < 4) {
      return NextResponse.json({ error: "Please describe the email topic in at least 4 characters." }, { status: 400 });
    }

    if (!tones.includes(tone)) {
      return NextResponse.json({ error: "Unsupported tone selected." }, { status: 400 });
    }

    if (!lengths.includes(length)) {
      return NextResponse.json({ error: "Unsupported length selected." }, { status: 400 });
    }

    const result = await generateEmail({ topic, tone, length });
    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected generation error." },
      { status: 500 },
    );
  }
}
