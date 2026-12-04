import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ScanSearch, Loader2, Sparkles } from "lucide-react";
import { AgentWorkflow } from "@/components/lexforge/agent-workflow";
import { DemoNotice, Glass, PageHeader, ProvisionQuote, StatusBadge } from "@/components/lexforge/ui";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { agents, provisions } from "@/lib/lexforge-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/analyzer")({
  head: () => pageHead("Feature Analyzer", "Describe a product feature and analyze it against multiple regulatory frameworks."),
  component: Analyzer,
});

const JURIS = ["European Union", "United States", "India", "China", "United Kingdom"];
const sample = {
  product: "PayNova",
  feature: "Cross-border fraud analytics",
  description: "Real-time transaction scoring that pools payment data from EU and Indian customers into a US-based ML cluster, with remote audit access for US regulators.",
  data: "Payment transactions, device identifiers, names, account numbers",
  storage: "Frankfurt (EU), Mumbai (IN), Virginia (US)",
  transfers: "EU → US, India → US",
  sector: "Financial services",
};

function Analyzer() {
  const [form, setForm] = useState(sample);
  const [juris, setJuris] = useState<string[]>(["European Union", "United States", "India"]);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<typeof form | null>(null);

  useEffect(() => {
    if (step < 0 || step >= agents.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step]);
  useEffect(() => { if (step === agents.length) setResult(form); }, [step, form]);

  const submit = (e: FormEvent) => { e.preventDefault(); setResult(null); setStep(0); };
  const running = step >= 0 && step < agents.length;
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  const relevant = provisions.filter((p) => juris.includes(p.jurisdiction));

  const fields: [keyof typeof form, string][] = [
    ["product", "Product or company name"], ["feature", "Proposed product feature"], ["data", "Types of data processed"],
    ["storage", "Data storage locations"], ["transfers", "Cross-border data transfers"], ["sector", "Industry sector"],
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Feature Analyzer" subtitle="Run a proposed feature through the six-agent compliance pipeline" icon={<ScanSearch className="h-5 w-5" />} />
      <Glass>
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
          {fields.map(([k, label]) => (
            <div key={k} className="space-y-1.5">
              <Label htmlFor={k}>{label}</Label>
              <Input id={k} value={form[k]} onChange={set(k)} required />
            </div>
          ))}
          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="description">Description of the feature</Label>
            <Textarea id="description" rows={3} value={form.description} onChange={set("description")} required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Countries or jurisdictions involved</Label>
            <div className="flex flex-wrap gap-2">
              {JURIS.map((j) => {
                const on = juris.includes(j);
                return (
                  <button type="button" key={j} aria-pressed={on} onClick={() => setJuris(on ? juris.filter((x) => x !== j) : [...juris, j])}
                    className={`rounded-full border px-3 py-1 text-sm transition-colors ${on ? "border-primary bg-primary/20 text-foreground" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                    {j}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="md:col-span-2">
            <button disabled={running || juris.length === 0} className="bg-gradient-primary shadow-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-60">
              {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {running ? "Analyzing…" : "Analyze Feature"}
            </button>
          </div>
        </form>
      </Glass>

      <Glass>
        <h2 className="mb-4 font-semibold">Agent workflow</h2>
        <AgentWorkflow step={step} />
      </Glass>

      {result && (
        <Glass className="space-y-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 className="truncate text-xl font-semibold">Analysis: {result.product} — {result.feature}</h2>
            <StatusBadge status="Potential Conflict" />
          </div>
          <DemoNotice>Simulated pipeline output built from the demo corpus. No live AI model was called.</DemoNotice>
          <div className="grid gap-4 md:grid-cols-3 text-sm">
            <div className="rounded-lg bg-background/30 p-3"><p className="text-xs text-muted-foreground">Sector</p><p>{result.sector}</p></div>
            <div className="rounded-lg bg-background/30 p-3"><p className="text-xs text-muted-foreground">Transfers</p><p>{result.transfers}</p></div>
            <div className="rounded-lg bg-background/30 p-3"><p className="text-xs text-muted-foreground">Storage</p><p>{result.storage}</p></div>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Retrieved provisions ({relevant.length})</h3>
            <div className="grid gap-3 lg:grid-cols-2">{relevant.map((p) => <ProvisionQuote key={p.id} p={p} compact />)}</div>
          </div>
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">AI interpretation (not a verified legal obligation)</p>
            The feature involves cross-border transfers of personal and payment data, so transfer conditions, disclosure obligations, erasure rights and breach notification are engaged. See the conflict matrix for side-by-side assessment.
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/matrix" className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-secondary">Open conflict matrix</Link>
            <Link to="/solutions" className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-secondary">Generate solutions</Link>
          </div>
        </Glass>
      )}
    </div>
  );
}
