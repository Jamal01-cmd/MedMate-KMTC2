import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border bg-white/82 p-5 shadow-sm dark:bg-slate-950/62", className)} {...props} />;
}
