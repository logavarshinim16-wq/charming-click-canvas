import { CheckCircle2, Loader2, Circle } from "lucide-react";
import { agents } from "@/lib/lexforge-data";
import { cn } from "@/lib/utils";

/** step: index of running agent; agents.length = all done; -1 = idle */
export function AgentWorkflow({ step }: { step: number }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((a, i) => {
        const state = step < 0 || i > step ? "idle" : i === step ? "running" : "done";
        return (
          <li
            key={a.name}
            className={cn(
              "relative rounded-xl border p-4 transition-all duration-500",
              state === "running" && "border-primary bg-primary/10 shadow-glow",
              state === "done" && "border-success/40 bg-success/5",
              state === "idle" && "border-border bg-background/30",
            )}
          >
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold">{i + 1}</span>
              <span className="min-w-0 truncate text-sm font-semibold">{a.name}</span>
              <span className="ml-auto shrink-0">
                {state === "running" ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : state === "done" ? <CheckCircle2 className="h-4 w-4 text-success" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{a.desc}</p>
            <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{state === "running" ? "Processing…" : state === "done" ? "Complete" : "Waiting"}</p>
          </li>
        );
      })}
    </ol>
  );
}
