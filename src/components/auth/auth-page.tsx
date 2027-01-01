import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";

type AuthMode = "login" | "register" | "forgot" | "reset";

export function AuthPage({ mode }: { mode: AuthMode }) {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center px-4 py-12">Loading secure access...</main>}>
      <AuthCard mode={mode} />
    </Suspense>
  );
}
