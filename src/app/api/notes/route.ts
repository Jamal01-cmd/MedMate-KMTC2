import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedContext, requireAdmin } from "@/lib/api";

const createNoteSchema = z.object({
  title: z.string().min(3),
  category: z.string().min(2),
  programme: z.string().min(2),
  summary: z.string().min(10),
  body: z.string().min(20),
  tags: z.array(z.string()).default([])
});

export async function GET(request: Request) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const url = new URL(request.url);
  const programme = url.searchParams.get("programme");
  const category = url.searchParams.get("category");
  const search = url.searchParams.get("q");

  let query = context.supabase
    .from("notes")
    .select("id, title, category, programme, summary, body, tags, created_at")
    .order("created_at", { ascending: false });

  if (programme) query = query.eq("programme", programme);
  if (category) query = query.eq("category", category);
  if (search) query = query.or(`title.ilike.%${search}%,summary.ilike.%${search}%,body.ilike.%${search}%`);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ notes: data });
}

export async function POST(request: Request) {
  const context = await requireAdmin();
  if ("error" in context) return context.error;

  const parsed = createNoteSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid note payload." }, { status: 400 });
  }

  const { data, error } = await context.supabase
    .from("notes")
    .insert(parsed.data)
    .select("id, title, category, programme, summary, body, tags, created_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ note: data }, { status: 201 });
}
