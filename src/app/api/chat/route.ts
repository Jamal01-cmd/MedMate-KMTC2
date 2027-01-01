import { NextResponse } from "next/server";
import { z } from "zod";
import { getGeminiClient, geminiModel, medicalSystemPrompt } from "@/lib/gemini";

const messageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1)
    })
  ),
  stream: z.boolean().optional()
});

function streamText(text: string) {
  const encoder = new TextEncoder();
  const words = text.split(/(\s+)/);

  return new Response(
    new ReadableStream({
      async start(controller) {
        for (const word of words) {
          controller.enqueue(encoder.encode(word));
          await new Promise((resolve) => setTimeout(resolve, 18));
        }
        controller.close();
      }
    }),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform"
      }
    }
  );
}

export async function POST(request: Request) {
  const parsed = messageSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid chat payload." }, { status: 400 });
  }

  const gemini = getGeminiClient();

  if (!gemini) {
    const fallback = "Gemini is not configured yet. Add `GEMINI_API_KEY` in your environment to enable live AI tutoring.";
    return parsed.data.stream ? streamText(fallback) : NextResponse.json({ answer: fallback });
  }

  try {
    if (parsed.data.stream) {
      const encoder = new TextEncoder();
      const completion = await gemini.chat.completions.create({
        model: geminiModel,
        temperature: 0.35,
        stream: true,
        messages: [
          { role: "system", content: medicalSystemPrompt },
          ...parsed.data.messages.map((message) => ({ role: message.role, content: message.content }))
        ]
      });

      return new Response(
        new ReadableStream({
          async start(controller) {
            for await (const chunk of completion) {
              const token = chunk.choices[0]?.delta?.content;
              if (token) {
                controller.enqueue(encoder.encode(token));
              }
            }
            controller.close();
          }
        }),
        {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform"
          }
        }
      );
    }

    const completion = await gemini.chat.completions.create({
      model: geminiModel,
      temperature: 0.35,
      messages: [
        { role: "system", content: medicalSystemPrompt },
        ...parsed.data.messages.map((message) => ({ role: message.role, content: message.content }))
      ]
    });

    return NextResponse.json({ answer: completion.choices[0]?.message.content ?? "No answer generated." });
  } catch {
    const error = "AI tutor is temporarily unavailable. Please try again.";
    return parsed.data.stream ? streamText(error) : NextResponse.json({ error }, { status: 503 });
  }
}
