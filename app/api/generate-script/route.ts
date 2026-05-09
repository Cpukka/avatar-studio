import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/app/lib/anthropic";
import { GenerateScriptRequest, GenerateScriptResponse } from "@/app/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body: GenerateScriptRequest = await req.json();
    const { topic, voice, language } = body;

    if (!topic?.trim()) {
      return NextResponse.json<GenerateScriptResponse>(
        { script: "", error: "Topic is required." },
        { status: 400 }
      );
    }

    const message = await anthropic.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `Write a punchy, engaging AI avatar video script (max 400 characters) about: "${topic}".
Voice style: ${voice}. Language: ${language}.
Rules:
- Start strong, hook in the first sentence
- Conversational and energetic
- Suitable for a 30–60 second video
- Return ONLY the script — no labels, titles, or markdown`,
        },
      ],
    });

    const text =
      message.content.find((b) => b.type === "text")?.text?.trim() ?? "";

    return NextResponse.json<GenerateScriptResponse>({ script: text.slice(0, 500) });
  } catch (err) {
    console.error("[generate-script]", err);
    return NextResponse.json<GenerateScriptResponse>(
      { script: "", error: "Failed to generate script. Check your API key." },
      { status: 500 }
    );
  }
}
