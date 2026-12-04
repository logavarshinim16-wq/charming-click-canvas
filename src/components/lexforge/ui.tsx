import type { ReactNode } from "react";
import { CheckCircle2, AlertTriangle, HelpCircle, Eye, ShieldAlert, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { DISCLAIMER, NOT_FOUND, type Provision, type Status } from "@/lib/lexforge-data";

const statusStyle: Record<Status, { cls: string; Icon: typeof CheckCircle2 }> = {
  Compliant: { cls: "bg-success/15 text-success border-success/30", Icon: CheckCircle2 },
  "Potential Conflict": { cls: "bg-destructive/15 text-destructive border-destructive/30", Icon: AlertTriangle },
  Unverified: { cls: "bg-muted text-muted-foreground border-border", Icon: HelpCircle },
  "Review Required": { cls: "bg-warning/15 text-warning border-warning/30", Icon: Eye },
};

export function StatusBadge({ status }: { status: Status }) {
  const { cls, Icon } = statusStyle[status];
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium", cls)}>
      <Icon className="h-3.5 w-3.5" /> {status}
    </span>
  );
}

export function PageHeader({ title, subtitle, icon, children }: { title: string; subtitle: string; icon: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between animate-fade-up">
      <div className="flex items-start gap-3">
        <div className="bg-gradient-primary shadow-glow grid h-11 w-11 shrink-0 place-items-center rounded-xl text-primary-foreground">{icon}</div>
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Glass({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("glass p-5 animate-fade-up", className)}>{children}</div>;
}

export function Disclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm text-warning">
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
      <p>{DISCLAIMER}</p>
    </div>
  );
}

export function DemoNotice({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-info/30 bg-info/10 px-3 py-2 text-xs text-info">
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children ?? "Demonstration data — no live AI analysis or legal verification has been performed."}</span>
    </div>
  );
}

export function ProvisionQuote({ p, compact }: { p: Provision; compact?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-primary">{p.jurisdiction}</span>
        <span className="text-muted-foreground">·</span>
        <span className="font-mono">{p.section}</span>
        <span className="ml-auto">
          {p.verified ? (
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-success">Verified source text</span>
          ) : (
            <StatusBadge status="Unverified" />
          )}
        </span>
      </div>
      {p.text ? (
        <blockquote className={cn("border-l-2 border-primary/60 pl-3 font-serif text-sm italic leading-relaxed", compact && "line-clamp-4")}>
          “{p.text}”
        </blockquote>
      ) : (
        <p className="text-sm font-medium text-warning">{NOT_FOUND}</p>
      )}
      <p className="mt-2 text-xs text-muted-foreground">{p.instrument} — {p.source}</p>
    </div>
  );
}
