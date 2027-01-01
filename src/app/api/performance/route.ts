import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedContext } from "@/lib/api";

const performanceSchema = z.object({
  feature: z.string().min(2),
  topic: z.string().min(2),
  score: z.number().min(0).max(100).optional(),
  metadata: z.record(z.unknown()).default({})
});

export async function GET() {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const { data, error } = await context.supabase
    .from("performance_events")
    .select("id, feature, topic, score, metadata, created_at")
    .eq("user_id", context.user.id)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const scored = data.filter((event) => typeof event.score === "number");
  const averageScore =
    scored.length > 0 ? scored.reduce((sum, event) => sum + Number(event.score), 0) / scored.length : null;

  return NextResponse.json({
    events: data,
    summary: {
      total_events: data.length,
      average_score: averageScore,
      weak_topics: scored.filter((event) => Number(event.score) < 60).map((event) => event.topic).slice(0, 8)
    }
  });
}

export async function POST(request: Request) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const parsed = performanceSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid performance payload." }, { status: 400 });
  }

  const { data, error } = await context.supabase
    .from("performance_events")
    .insert({ ...parsed.data, user_id: context.user.id })
    .select("id, feature, topic, score, metadata, created_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ event: data }, { status: 201 });
}
