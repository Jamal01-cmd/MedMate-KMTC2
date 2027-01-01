import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/auth";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function getAuthenticatedContext() {
  if (!isSupabaseConfigured()) {
    return { error: jsonError("Supabase is not configured.", 503) };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: jsonError("Authentication required.", 401) };
  }

  return { supabase, user };
}

export async function requireAdmin() {
  const context = await getAuthenticatedContext();
  if ("error" in context) {
    return context;
  }

  const { data, error } = await context.supabase
    .from("profiles")
    .select("role")
    .eq("id", context.user.id)
    .single();

  if (error || data?.role !== "admin") {
    return { error: jsonError("Admin access required.", 403) };
  }

  return context;
}
