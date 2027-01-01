"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HeartPulse, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { getSiteUrl, isSupabaseConfigured } from "@/lib/auth";

type AuthMode = "login" | "register" | "forgot" | "reset";

const authCopy: Record<AuthMode, { title: string; subtitle: string; cta: string }> = {
  login: {
    title: "Welcome back",
    subtitle: "Sign in to continue your KMTC study session.",
    cta: "Sign in"
  },
  register: {
    title: "Create your account",
    subtitle: "Start revising with MedMate AI and track your progress.",
    cta: "Create account"
  },
  forgot: {
    title: "Reset your password",
    subtitle: "We will send a secure reset link to your email.",
    cta: "Send reset link"
  },
  reset: {
    title: "Choose a new password",
    subtitle: "Enter a strong password to secure your MedMate account.",
    cta: "Update password"
  }
};

export function AuthCard({ mode: initialMode }: { mode: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const copy = authCopy[mode];
  const configured = isSupabaseConfigured();
  const nextPath = searchParams.get("next") ?? "/dashboard";

  const redirectTo = useMemo(() => {
    const siteUrl = getSiteUrl();
    const next = mode === "forgot" ? "/reset-password" : "/dashboard";
    return `${siteUrl}/auth/callback?next=${encodeURIComponent(next)}`;
  }, [mode]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("fullName") ?? "");

    if (!configured) {
      setMessage("Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.");
      return;
    }

    setLoading(true);
    setMessage("");
    const supabase = createClient();

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : mode === "register"
          ? await supabase.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: redirectTo,
                data: { full_name: fullName }
              }
            })
          : mode === "forgot"
            ? await supabase.auth.resetPasswordForEmail(email, { redirectTo })
            : await supabase.auth.updateUser({ password });

    setLoading(false);

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (mode === "forgot") {
      setMessage("Password reset link sent. Check your email.");
      return;
    }

    if (mode === "register") {
      setMessage("Account created. Confirm your email if Supabase email confirmation is enabled.");
      return;
    }

    window.location.href = nextPath;
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <Card className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartPulse className="h-6 w-6" />
          </span>
          <div>
            <p className="font-bold">MedMate KMTC</p>
            <p className="text-sm text-muted-foreground">Secure student access</p>
          </div>
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-black tracking-tight">{copy.title}</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy.subtitle}</p>
        </div>
        {(mode === "login" || mode === "register") && (
          <div className="mb-6 grid grid-cols-2 rounded-md bg-muted p-1">
            {(["login", "register"] as const).map((item) => (
              <button
                key={item}
                type="button"
                className={`rounded-md px-3 py-2 text-sm font-semibold capitalize ${mode === item ? "bg-background shadow-sm" : "text-muted-foreground"}`}
                onClick={() => setMode(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && <Input name="fullName" placeholder="Full name" required />}
          {mode !== "reset" && <Input name="email" type="email" placeholder="student@kmtc.ac.ke" required />}
          {mode !== "forgot" && <Input name="password" type="password" placeholder="Password" required minLength={6} />}
          <Button className="w-full" type="submit" disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {copy.cta}
          </Button>
        </form>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          {mode !== "forgot" && mode !== "reset" && (
            <Link href="/forgot-password" className="font-semibold text-primary">
              Forgot password?
            </Link>
          )}
          {mode !== "login" && (
            <Link href="/login" className="font-semibold text-muted-foreground hover:text-foreground">
              Back to login
            </Link>
          )}
        </div>
        {message && <p className="mt-4 rounded-md bg-muted p-3 text-sm text-muted-foreground">{message}</p>}
      </Card>
    </main>
  );
}
