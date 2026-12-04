import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GitCompareArrows } from "lucide-react";
import { DemoNotice, Glass, PageHeader, ProvisionQuote, StatusBadge } from "@/components/lexforge/ui";
import { conflicts, getProvision } from "@/lib/lexforge-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/conflicts")({
  head: () => pageHead("Conflict Detection", "Side-by-side review of retrieved clauses: direct conflict, conditional tension or no conflict."),
  component: Conflicts,
});

function Conflicts() {
  const [sel, setSel] = useState(conflicts[0]!.id);
  const c = conflicts.find((x) => x.id === sel) ?? conflicts[0]!;
  const a = getProvision(c.a)!;
  const b = getProvision(c.b)!;
  return (
    <div className="space-y-6">
      <PageHeader title="Conflict Detection" subtitle="Two obligations are not treated as conflicting merely because they differ" icon={<GitCompareArrows className="h-5 w-5" />} />
      <div className="flex flex-wrap gap-2">
        {conflicts.map((x) => (
          <button key={x.id} onClick={() => setSel(x.id)} className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${x.id === sel ? "border-primary bg-primary/20" : "border-border hover:bg-secondary"}`}>
            {x.id}
          </button>
        ))}
      </div>
      <Glass className="space-y-5" key={c.id}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h2 className="text-xl font-semibold">{c.id}: {a.jurisdiction} vs {b.jurisdiction}</h2>
          <StatusBadge status={c.status} />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <ProvisionQuote p={a} />
          <ProvisionQuote p={b} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-background/30 p-4"><p className="text-xs text-muted-foreground">Determination</p><p className="mt-1 font-display text-lg font-semibold">{c.nature}</p></div>
          <div className="rounded-lg bg-background/30 p-4"><p className="text-xs text-muted-foreground">Severity</p><p className="mt-1 font-display text-lg font-semibold">{c.severity}</p></div>
          <div className="rounded-lg bg-background/30 p-4"><p className="text-xs text-muted-foreground">Citation check</p><p className="mt-1 font-display text-lg font-semibold">{a.verified && b.verified ? "Both verified" : "Unverified"}</p></div>
        </div>
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">Why — AI interpretation</p>
          {c.why}
        </div>
        <div className="rounded-lg border border-success/30 bg-success/5 p-4 text-sm">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-success">Proposed resolution</p>
          {c.resolution}
        </div>
        <DemoNotice>Sample conflict analysis prepared for demonstration.</DemoNotice>
      </Glass>
    </div>
  );
}
