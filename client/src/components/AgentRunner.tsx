import { useState, useEffect, useRef } from "react";
import { Play, RotateCcw, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface RunStep {
  label: string;
  detail?: string;
}

interface AgentRunnerProps {
  steps: RunStep[];
  onComplete?: () => void;
  runLabel?: string;
  stepMs?: number;
  children?: (state: { done: boolean; running: boolean }) => React.ReactNode;
}

// Shared "watch the agent think" runner used across every demo.
export function AgentRunner({ steps, onComplete, runLabel = "Run agent", stepMs = 700, children }: AgentRunnerProps) {
  const [active, setActive] = useState(-1); // index currently processing
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const start = () => {
    clearTimeout(timer.current);
    setDone(false);
    setRunning(true);
    setActive(0);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setActive(-1);
    setRunning(false);
    setDone(false);
  };

  useEffect(() => {
    if (!running) return;
    if (active < 0) return;
    if (active >= steps.length) {
      setRunning(false);
      setDone(true);
      onComplete?.();
      return;
    }
    timer.current = setTimeout(() => setActive((a) => a + 1), stepMs);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, running]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button onClick={start} disabled={running} data-testid="button-run-agent" className="gap-2">
          {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
          {running ? "Working…" : done ? "Run again" : runLabel}
        </Button>
        {(done || running) && (
          <Button variant="ghost" size="sm" onClick={reset} className="gap-1.5 text-muted-foreground" data-testid="button-reset-agent">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
        )}
      </div>

      <ol className="space-y-1.5">
        {steps.map((s, i) => {
          const state = i < active || done ? "done" : i === active && running ? "active" : "idle";
          return (
            <li
              key={i}
              className={`flex items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors ${
                state === "active" ? "bg-accent" : state === "done" ? "" : "opacity-45"
              }`}
              data-testid={`step-${i}`}
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                {state === "done" ? (
                  <Check className="h-4 w-4 text-chart-3" />
                ) : state === "active" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                )}
              </span>
              <span>
                <span className="font-medium">{s.label}</span>
                {s.detail && <span className="block text-xs text-muted-foreground">{s.detail}</span>}
              </span>
            </li>
          );
        })}
      </ol>

      {children?.({ done, running })}
    </div>
  );
}

// Animated count-up number for KPI / result reveals.
export function CountUp({ value, prefix = "", suffix = "", decimals = 0, run = true }: { value: number; prefix?: string; suffix?: string; decimals?: number; run?: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) { setN(0); return; }
    let raf = 0;
    const start = performance.now();
    const dur = 900;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, run]);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}
