import { useState } from "react";
import { FileText, ChevronDown, GraduationCap } from "lucide-react";

interface SopPanelProps {
  teaches: string;
  sop: string[];
  humanTime: string;
  agentTime: string;
}

// Collapsible "Standard Operating Procedure + what students learn" block.
export function SopPanel({ teaches, sop, humanTime, agentTime }: SopPanelProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2.5 rounded-lg border border-chart-2/30 bg-chart-2/5 p-3.5">
        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-chart-2" />
        <div className="text-sm">
          <span className="font-semibold">What you learn: </span>
          <span className="text-muted-foreground">{teaches}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Before AI</p>
          <p className="mt-1 text-sm font-semibold text-destructive">{humanTime}</p>
        </div>
        <div className="rounded-lg border bg-card p-3">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">With the agent</p>
          <p className="mt-1 text-sm font-semibold text-chart-3">{agentTime}</p>
        </div>
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border bg-card px-3.5 py-2.5 text-sm font-medium hover-elevate"
        data-testid="button-toggle-sop"
      >
        <span className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" /> Standard Operating Procedure
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ol className="space-y-2 rounded-lg border bg-muted/40 p-4">
          {sop.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>
                {i + 1}
              </span>
              <span className="text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
