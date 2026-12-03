import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardStat } from "@/types/dashboard";

export function StatsCard({ stat }: { stat: DashboardStat }) {
  return (
    <Card className="rounded-xl border border-border/60 bg-card ring-0">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums">
          {stat.value}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{stat.hint}</p>
      </CardContent>
    </Card>
  );
}
