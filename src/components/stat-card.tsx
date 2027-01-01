import { Card } from "@/components/ui/card";

export function StatCard({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <Card>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
      <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">{trend}</p>
    </Card>
  );
}
