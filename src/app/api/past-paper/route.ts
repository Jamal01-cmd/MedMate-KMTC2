import { NextResponse } from "next/server";
import { z } from "zod";
import { getGeminiClient, geminiModel, medicalSystemPrompt } from "@/lib/gemini";

const schema = z.object({
  question: z.string().min(10)
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Paste a longer past paper question." }, { status: 400 });
  }

  const gemini = getGeminiClient();

  if (!gemini) {
    return NextResponse.json({
      explanation: "Gemini is not configured yet. Add GEMINI_API_KEY to generate past paper explanations."
    });
  }

  try {
    const completion = await gemini.chat.completions.create({
      model: geminiModel,
      temperature: 0.25,
      messages: [
        { role: "system", content: medicalSystemPrompt },
        {
          role: "user",
          content: `Analyze this KMTC-style past paper question. Provide: key answer points, marking scheme, common mistakes, viva/OSCE extension, and revision summary.\n\n${parsed.data.question}`
        }
      ]
    });

    return NextResponse.json({ explanation: completion.choices[0]?.message.content ?? "No explanation generated." });
  } catch {
    return NextResponse.json({ error: "Past paper analysis is temporarily unavailable. Please try again." }, { status: 503 });
  }
}
