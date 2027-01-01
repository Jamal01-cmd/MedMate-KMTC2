import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedContext } from "@/lib/api";

const updateProfileSchema = z.object({
  full_name: z.string().min(2).optional(),
  programme: z.string().min(2).optional(),
  year_of_study: z.number().int().min(1).max(6).optional()
});

export async function GET() {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const { data, error } = await context.supabase
    .from("profiles")
    .select("id, full_name, programme, year_of_study, role, created_at")
    .eq("id", context.user.id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ profile: data });
}

export async function PATCH(request: Request) {
  const context = await getAuthenticatedContext();
  if ("error" in context) return context.error;

  const parsed = updateProfileSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid profile payload." }, { status: 400 });
  }

  const { data, error } = await context.supabase
    .from("profiles")
    .update(parsed.data)
    .eq("id", context.user.id)
    .select("id, full_name, programme, year_of_study, role, created_at")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ profile: data });
}
