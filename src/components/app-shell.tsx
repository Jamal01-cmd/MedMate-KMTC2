import Link from "next/link";
import type { Route } from "next";
import { ReactNode } from "react";
import { HeartPulse, LogOut } from "lucide-react";
import { navItems } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r bg-white/82 backdrop-blur-xl dark:bg-slate-950/84 lg:block">
        <div className="flex h-20 items-center gap-3 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold">MedMate KMTC</p>
            <p className="text-xs text-muted-foreground">AI medical education</p>
          </div>
        </div>
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href as Route}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/86 px-4 backdrop-blur-xl sm:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Workspace</p>
            <h1 className="text-lg font-bold">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <form action="/auth/signout" method="post">
              <Button variant="ghost" className="h-10 px-3" type="submit">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </form>
            <ThemeToggle />
          </div>
        </header>
        <div className="p-4 sm:p-8">{children}</div>
      </main>
    </div>
  );
}
