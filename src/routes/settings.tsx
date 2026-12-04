import { createFileRoute } from "@tanstack/react-router";
import { Settings as Cog } from "lucide-react";
import { toast } from "sonner";
import { Disclaimer, Glass, PageHeader } from "@/components/lexforge/ui";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Workspace preferences and legal safeguards."),
  component: Settings,
});

const safeguards = [
  "Every legal claim must cite an exact retrieved statutory section",
  "Preserve original statutory wording in quotations",
  "Never fabricate legal citations",
  "Preserve rights to erasure and breach notification requirements",
  "Mark claims without evidence as Unverified",
];
const prefs = ["Email me when an analysis finishes", "Flag High-severity conflicts on the dashboard", "Include AI interpretations in exported reports"];

function Settings() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Workspace preferences" icon={<Cog className="h-5 w-5" />} />
      <Glass>
        <h2 className="mb-1 font-semibold">Mandatory legal safeguards</h2>
        <p className="mb-4 text-sm text-muted-foreground">Always on — these cannot be disabled.</p>
        <ul className="space-y-3">{safeguards.map((s) => <li key={s} className="flex items-center justify-between gap-4 text-sm"><span>{s}</span><Switch checked disabled aria-label={s} /></li>)}</ul>
      </Glass>
      <Glass>
        <h2 className="mb-4 font-semibold">Preferences</h2>
        <ul className="space-y-3">{prefs.map((p, i) => <li key={p} className="flex items-center justify-between gap-4"><Label htmlFor={`p${i}`}>{p}</Label><Switch id={`p${i}`} defaultChecked={i !== 0} onCheckedChange={() => toast.success("Preference saved for this session")} /></li>)}</ul>
      </Glass>
      <Disclaimer />
    </div>
  );
}
