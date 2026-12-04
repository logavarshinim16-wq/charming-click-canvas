import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Grid3x3 } from "lucide-react";
import { Glass, PageHeader, StatusBadge, DemoNotice } from "@/components/lexforge/ui";
import { conflicts, getProvision, NOT_FOUND, type ConflictNature } from "@/lib/lexforge-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/matrix")({
  head: () => pageHead("Conflict Matrix", "Interactive matrix of legal conflicts between jurisdictions with severity and resolutions."),
  component: Matrix,
});

const filters: ("All" | ConflictNature)[] = ["All", "Direct conflict", "Conditional tension", "No conflict", "Unverified"];

function Matrix() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);
  const rows = conflicts.filter((c) => f === "All" || c.nature === f);
  const cols = ["Conflict ID", "Jurisdiction A", "Legal provision A", "Jurisdiction B", "Legal provision B", "Nature of conflict", "Why the clauses conflict", "Severity", "Proposed resolution", "Source references", "Status"];
  return (
    <div className="space-y-6">
      <PageHeader title="Legal Conflict Matrix" subtitle="Click a row to expand the exact retrieved clauses" icon={<Grid3x3 className="h-5 w-5" />} />
      <div className="flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`rounded-full border px-3 py-1 text-sm ${x === f ? "border-primary bg-primary/20" : "border-border text-muted-foreground hover:bg-secondary"}`}>{x}</button>
        ))}
      </div>
      <Glass className="overflow-x-auto p-0">
        <table className="w-full min-w-[1400px] text-left text-sm">
          <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
            <tr>{cols.map((c) => <th key={c} className="px-4 py-3 font-medium">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((c) => {
              const a = getProvision(c.a)!;
              const b = getProvision(c.b)!;
              return [
                <tr key={c.id} onClick={() => setOpen(open === c.id ? null : c.id)} className="cursor-pointer border-b border-border align-top transition-colors hover:bg-primary/5">
                  <td className="px-4 py-3 font-mono text-primary">{c.id}</td>
                  <td className="px-4 py-3">{a.jurisdiction}</td>
                  <td className="px-4 py-3 font-mono text-xs">{a.section}</td>
                  <td className="px-4 py-3">{b.jurisdiction}</td>
                  <td className="px-4 py-3 font-mono text-xs">{b.section}</td>
                  <td className="px-4 py-3 font-medium">{c.nature}</td>
                  <td className="max-w-xs px-4 py-3 text-muted-foreground"><span className="line-clamp-3">{c.why}</span></td>
                  <td className="px-4 py-3">{c.severity}</td>
                  <td className="max-w-xs px-4 py-3 text-muted-foreground"><span className="line-clamp-3">{c.resolution}</span></td>
                  <td className="px-4 py-3 text-xs">{a.instrument}<br />{b.instrument}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                </tr>,
                open === c.id && (
                  <tr key={c.id + "-x"} className="border-b border-border bg-background/40">
                    <td colSpan={cols.length} className="px-4 py-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        {[a, b].map((p) => (
                          <div key={p.id}>
                            <p className="mb-1 text-xs font-semibold text-primary">{p.jurisdiction} — {p.section}</p>
                            {p.text ? <blockquote className="border-l-2 border-primary/60 pl-3 font-serif italic">“{p.text}”</blockquote> : <p className="text-warning">{NOT_FOUND}</p>}
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ),
              ];
            })}
          </tbody>
        </table>
      </Glass>
      <DemoNotice />
    </div>
  );
}
