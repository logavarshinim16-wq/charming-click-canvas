import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutDashboard, BookOpenCheck, AlertTriangle, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Disclaimer, DemoNotice, Glass, PageHeader, StatusBadge } from "@/components/lexforge/ui";
import { conflicts, history, jurisdictionStats, provisions } from "@/lib/lexforge-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Dashboard", "Overview of regulations analyzed, conflicts detected and jurisdiction-wise compliance."),
  component: Dashboard,
});

function Dashboard() {
  const stats = [
    { label: "Regulations analyzed", value: provisions.length * 23, icon: BookOpenCheck, tone: "text-primary" },
    { label: "Legal conflicts detected", value: conflicts.filter((c) => c.nature !== "No conflict").length, icon: AlertTriangle, tone: "text-destructive" },
    { label: "Compliance status", value: "78%", icon: ShieldCheck, tone: "text-success" },
    { label: "Pending reviews", value: conflicts.filter((c) => c.status === "Review Required" || c.status === "Unverified").length, icon: Clock, tone: "text-warning" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Compliance Command Center" subtitle="Cross-jurisdictional regulatory posture at a glance" icon={<LayoutDashboard className="h-5 w-5" />}>
        <Link to="/analyzer" className="bg-gradient-primary shadow-glow inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]">
          New analysis <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>
      <Disclaimer />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Glass key={s.label} className="transition-transform hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <s.icon className={`h-5 w-5 ${s.tone}`} />
            </div>
            <p className="mt-3 font-display text-3xl font-semibold">{s.value}</p>
          </Glass>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        <Glass className="lg:col-span-3">
          <h2 className="mb-4 font-semibold">Jurisdiction-wise compliance (%)</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jurisdictionStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} cursor={{ fill: "var(--muted)" }} />
                <Legend />
                <Bar dataKey="compliant" name="Compliant" stackId="a" fill="var(--chart-3)" />
                <Bar dataKey="review" name="Review Required" stackId="a" fill="var(--chart-4)" />
                <Bar dataKey="unverified" name="Unverified" stackId="a" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <DemoNotice />
        </Glass>
        <Glass className="lg:col-span-2">
          <h2 className="mb-4 font-semibold">Recent analysis history</h2>
          <ul className="space-y-3">
            {history.map((h) => (
              <li key={h.id} className="rounded-lg border border-border bg-background/30 p-3">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                  <p className="truncate text-sm font-medium">{h.product} — {h.feature}</p>
                  <StatusBadge status={h.status} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{h.id} · {h.jurisdictions} · {h.date}</p>
              </li>
            ))}
          </ul>
        </Glass>
      </div>
    </div>
  );
}
