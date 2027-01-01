import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedContext } from "@/lib/api";

const updateConversationSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  messages: z
    .array(
      z.object({
        id: z.string().optional(),
        role: z.enum(["user", "assistant"]),
        content: z.string()
      })
    )
    .optional()
});

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const { id } = await params;
  const parsed = updateConversationSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid conversation payload." }, { status: 400 });
  }

  const { data, error } = await context.supabase
    .from("ai_conversations")
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", context.user.id)
    .select("id, title, messages, created_at, updated_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ conversation: data });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const { id } = await params;
  const { error } = await context.supabase
    .from("ai_conversations")
    .delete()
    .eq("id", id)
    .eq("user_id", context.user.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
