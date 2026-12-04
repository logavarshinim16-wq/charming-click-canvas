import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FlaskConical, Loader2, Play, TriangleAlert } from "lucide-react";
import { Glass, PageHeader, ProvisionQuote, StatusBadge } from "@/components/lexforge/ui";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { conflicts, provisions } from "@/lib/lexforge-data";
import { addAmendment, simulateAmendment, useAmendments } from "@/lib/lexforge-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/simulator")({
  head: () => pageHead("Regulatory Simulator", "Apply hypothetical amendments and see how compliance results and architecture change."),
  component: Simulator,
});

type Result = ReturnType<typeof simulateAmendment> & { text: string };

function Simulator() {
  const verified = provisions.filter((p) => p.verified);
  const [pid, setPid] = useState(verified[0]!.id);
  const [text, setText] = useState("Personal data of EU residents shall be stored only within the Union and shall not be transferred outside it for any purpose.");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const history = useAmendments();
  const p = provisions.find((x) => x.id === pid)!;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const r = simulateAmendment(pid, text);
      setResult({ ...r, text });
      addAmendment({ id: `SIM-${history.length + 1}`, provisionId: pid, text, appliedAt: new Date().toLocaleString(), newConflicts: r.newConflicts, affected: r.affected });
      setRunning(false);
    }, 1400);
    return () => clearTimeout(t);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const before = conflicts.filter((c) => c.nature !== "No conflict").length;

  return (
    <div className="space-y-6">
      <PageHeader title="Regulatory Amendment Simulator" subtitle="Model how a hypothetical change in law would ripple through your compliance posture" icon={<FlaskConical className="h-5 w-5" />} />
      <div className="flex items-start gap-2 rounded-xl border border-accent bg-accent/40 p-3 text-sm">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        Simulated amendments are <strong>hypothetical</strong> and are not actual legislation.
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Glass className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="prov">Existing legal provision</Label>
            <select id="prov" value={pid} onChange={(e) => setPid(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              {verified.map((v) => <option key={v.id} value={v.id}>{v.jurisdiction} — {v.section} ({v.topic})</option>)}
            </select>
          </div>
          <ProvisionQuote p={p} compact />
          <div className="space-y-1.5">
            <Label htmlFor="amend">Simulated amendment (hypothetical)</Label>
            <Textarea id="amend" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <button onClick={() => setRunning(true)} disabled={running || !text.trim()} className="bg-gradient-primary shadow-glow inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60">
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />} {running ? "Re-running analysis…" : "Apply amendment"}
          </button>
        </Glass>
        <Glass>
          <h2 className="mb-3 font-semibold">Old vs new compliance</h2>
          {!result ? <p className="text-sm text-muted-foreground">Apply an amendment to compare results.</p> : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-background/30 p-3"><p className="text-xs text-muted-foreground">Before</p><p className="font-display text-2xl">{before} open issues</p><StatusBadge status="Review Required" /></div>
                <div className="rounded-lg bg-background/30 p-3"><p className="text-xs text-muted-foreground">After (hypothetical)</p><p className="font-display text-2xl">{before + result.newConflicts.length} open issues</p><StatusBadge status={result.newConflicts.length ? "Potential Conflict" : "Compliant"} /></div>
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold">Newly introduced conflicts</p>
                {result.newConflicts.length ? <ul className="list-disc space-y-1 pl-5 text-sm">{result.newConflicts.map((c) => <li key={c}>{c}</li>)}</ul> : <p className="text-sm text-muted-foreground">None detected by the demo rules.</p>}
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold">Architecture components needing revision</p>
                <div className="flex flex-wrap gap-2">{result.affected.length ? result.affected.map((a) => <span key={a} className="rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-xs text-warning">{a}</span>) : <span className="text-sm text-muted-foreground">None</span>}</div>
              </div>
              <p className="text-xs text-muted-foreground">Demo re-evaluation uses keyword rules, not a live AI model.</p>
            </div>
          )}
        </Glass>
      </div>
      {history.length > 0 && (
        <Glass>
          <h2 className="mb-3 font-semibold">Amendment history (this session)</h2>
          <ul className="space-y-2 text-sm">{history.map((h) => <li key={h.id} className="rounded-lg border border-border p-3"><span className="font-mono text-primary">{h.id}</span> · {h.provisionId} · {h.appliedAt}<p className="mt-1 text-muted-foreground">HYPOTHETICAL: {h.text}</p></li>)}</ul>
        </Glass>
      )}
    </div>
  );
}
