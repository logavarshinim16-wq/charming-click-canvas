import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, CheckCircle2, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { Disclaimer, Glass, PageHeader } from "@/components/lexforge/ui";
import { conflicts, DISCLAIMER, getProvision, NOT_FOUND, provisions, solutions } from "@/lib/lexforge-data";
import { useAmendments, type Amendment } from "@/lib/lexforge-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reports")({
  head: () => pageHead("Compliance Reports", "Generate a downloadable compliance report with provisions, conflicts and citation status."),
  component: Reports,
});

function buildReport(amendments: Amendment[]) {
  const L: string[] = [];
  L.push("# LexForge Compliance Report", "", `> ${DISCLAIMER}`, "", "_Generated from demonstration data. No live AI analysis or legal verification was performed._", "");
  L.push("## Product feature", "PayNova — Cross-border fraud analytics. Real-time transaction scoring pooling EU and Indian payment data into a US ML cluster, with remote regulator audit access.", "");
  L.push("## Jurisdictions analyzed", [...new Set(provisions.map((p) => p.jurisdiction))].join(", "), "");
  L.push("## Retrieved legal provisions");
  provisions.forEach((p) => L.push(`### ${p.jurisdiction} — ${p.instrument}, ${p.section}`, p.text ? `> "${p.text}"` : `**${NOT_FOUND}**`, `Source: ${p.source} · ${p.verified ? "Verified" : "Unverified"}`, ""));
  L.push("## Conflict matrix", "| ID | Provision A | Provision B | Nature | Severity | Status |", "|---|---|---|---|---|---|");
  conflicts.forEach((c) => { const a = getProvision(c.a)!; const b = getProvision(c.b)!; L.push(`| ${c.id} | ${a.jurisdiction} ${a.section} | ${b.jurisdiction} ${b.section} | ${c.nature} | ${c.severity} | ${c.status} |`); });
  L.push("", "## Technical recommendations");
  solutions.forEach((s) => L.push(`- **${s.title}** — ${s.detail}`));
  L.push("", "## Unresolved issues");
  conflicts.filter((c) => c.status !== "Compliant").forEach((c) => L.push(`- ${c.id}: ${c.resolution}`));
  L.push("", "## Citation verification status");
  provisions.forEach((p) => L.push(`- ${p.id}: ${p.verified ? "Verified against source text" : "Unverified"}`));
  L.push("", "## Regulatory amendment history (hypothetical)");
  if (!amendments.length) L.push("No simulated amendments applied.");
  amendments.forEach((a) => L.push(`- ${a.id} (${a.appliedAt}) on ${a.provisionId}: "${a.text}" — new conflicts: ${a.newConflicts.length}; components to revise: ${a.affected.join(", ") || "none"}`));
  return L.join("\n");
}

function Reports() {
  const amendments = useAmendments();
  const download = () => {
    const blob = new Blob([buildReport(amendments)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "lexforge-compliance-report.md"; a.click();
    URL.revokeObjectURL(url);
    toast.success("Report downloaded");
  };
  const sections = ["Product feature description", "Jurisdictions analyzed", "Retrieved legal provisions", "Conflict matrix", "Technical recommendations", "Unresolved issues", "Citation verification status", "Regulatory amendment history"];
  return (
    <div className="space-y-6">
      <PageHeader title="Compliance Report Generator" subtitle="Export an audit-ready draft of the current analysis" icon={<FileText className="h-5 w-5" />}>
        <button onClick={download} className="bg-gradient-primary shadow-glow inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-primary-foreground"><Download className="h-4 w-4" />Download report</button>
      </PageHeader>
      <Disclaimer />
      <div className="grid gap-4 lg:grid-cols-2">
        <Glass>
          <h2 className="mb-3 font-semibold">Report contents</h2>
          <ul className="space-y-2 text-sm">{sections.map((s) => <li key={s} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-success" />{s}</li>)}</ul>
          <p className="mt-3 text-xs text-muted-foreground">Includes {amendments.length} simulated amendment(s) from this session.</p>
        </Glass>
        <Glass>
          <h2 className="mb-3 font-semibold">Citation verification</h2>
          <ul className="space-y-2 text-sm">
            {provisions.map((p) => (
              <li key={p.id} className="flex items-center gap-2">
                {p.verified ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> : <HelpCircle className="h-4 w-4 shrink-0 text-muted-foreground" />}
                <span className="min-w-0 truncate">{p.jurisdiction} — {p.section}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{p.verified ? "Verified" : "Unverified"}</span>
              </li>
            ))}
          </ul>
        </Glass>
      </div>
    </div>
  );
}
