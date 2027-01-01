import { Activity, CalendarCheck, Target } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/stat-card";
import { dashboardMetrics } from "@/lib/data";

export default function DashboardPage() {
  return (
    <AppShell title="Student Dashboard">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Weekly performance</h2>
            <Activity className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-8 space-y-5">
            {["Infectious diseases", "Maternal health", "Pharmacology", "Hematology"].map((topic, index) => (
              <div key={topic}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{topic}</span>
                  <span className="font-semibold">{68 + index * 7}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${68 + index * 7}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Today&apos;s plan</h2>
          <div className="mt-5 space-y-4">
            <div className="flex gap-3">
              <Target className="h-5 w-5 text-primary" />
              <p className="text-sm leading-6 text-muted-foreground">Revise pneumonia classification and danger signs.</p>
            </div>
            <div className="flex gap-3">
              <CalendarCheck className="h-5 w-5 text-accent" />
              <p className="text-sm leading-6 text-muted-foreground">Complete one OSCE station and one dosage calculation.</p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
