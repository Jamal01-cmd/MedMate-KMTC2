import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedContext } from "@/lib/api";

const conversationSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1).max(120),
  messages: z.array(
    z.object({
      id: z.string().optional(),
      role: z.enum(["user", "assistant"]),
      content: z.string()
    })
  )
});

export async function GET() {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const { data, error } = await context.supabase
    .from("ai_conversations")
    .select("id, title, messages, created_at, updated_at")
    .order("updated_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ conversations: data });
}

export async function POST(request: Request) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const parsed = conversationSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid conversation payload." }, { status: 400 });
  }

  const { data, error } = await context.supabase
    .from("ai_conversations")
    .upsert({ ...parsed.data, user_id: context.user.id, updated_at: new Date().toISOString() }, { onConflict: "id" })
    .select("id, title, messages, created_at, updated_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ conversation: data }, { status: 201 });
}
