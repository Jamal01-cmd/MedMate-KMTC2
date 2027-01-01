import { ShieldCheck, UsersRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <AppShell title="Admin Dashboard">
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          ["Active students", "2,480", "Across KMTC programmes"],
          ["Notes published", "164", "23 reviewed this week"],
          ["AI sessions", "18,920", "Clinical safety logs enabled"]
        ].map(([label, value, detail]) => (
          <Card key={label}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <UsersRound className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold">Student cohorts</h2>
          </div>
          <div className="mt-5 space-y-3 text-sm text-muted-foreground">
            <p>Clinical Medicine: 782 learners</p>
            <p>Nursing: 936 learners</p>
            <p>Pharmacy: 418 learners</p>
            <p>Laboratory Sciences: 344 learners</p>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-accent" />
            <h2 className="text-xl font-bold">Governance</h2>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Review flagged AI answers, update approved notes, audit content quality, and monitor aggregate learning outcomes.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
