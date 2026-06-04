import { Link, useRoute } from "wouter";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AGENTS } from "@/data/company";
import { SOPS } from "@/data/sops";
import { DEMOS } from "@/components/demos";
import { SopPanel } from "@/components/SopPanel";

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as any)[name] ?? Icons.Circle;
  return <C className={className} />;
}

export default function AgentPage() {
  const [, params] = useRoute("/agent/:id");
  const agent = AGENTS.find((a) => a.id === params?.id);

  if (!agent) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <p className="text-muted-foreground">Agent not found.</p>
        <Link href="/" className="mt-3 inline-block text-primary underline-offset-2 hover:underline">Back to overview</Link>
      </div>
    );
  }

  const Demo = DEMOS[agent.id];
  const idx = AGENTS.findIndex((a) => a.id === agent.id);
  const next = AGENTS[(idx + 1) % AGENTS.length];

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-8 md:px-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground" data-testid="link-back">
        <Icons.ArrowLeft className="h-4 w-4" />All agents
      </Link>

      {/* Header */}
      <header className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon name={agent.icon} className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{agent.name}</h1>
            <p className="text-sm font-medium text-primary">{agent.role}</p>
          </div>
          <Badge variant="outline" className="ml-auto">{agent.group}</Badge>
        </div>
        <p className="text-base text-muted-foreground">{agent.blurb}</p>
        <div className="flex flex-wrap gap-1.5">
          {agent.tools.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs font-normal">{t}</Badge>
          ))}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Live demo */}
        <section className="rounded-xl border bg-card p-5 lg:col-span-3">
          <div className="mb-4 flex items-center gap-2">
            <Icons.Sparkles className="h-4 w-4 text-primary" />
            <h2 className="font-semibold">Watch it work</h2>
            <Badge variant="outline" className="ml-auto gap-1 text-[10px] text-chart-3">
              <span className="h-1.5 w-1.5 rounded-full bg-chart-3" />Simulated
            </Badge>
          </div>
          <Demo />
        </section>

        {/* SOP + learning */}
        <aside className="space-y-3 lg:col-span-2">
          <SopPanel teaches={agent.teaches} sop={SOPS[agent.id]} humanTime={agent.humanTime} agentTime={agent.agentTime} />
        </aside>
      </div>

      {/* Next */}
      <div className="flex justify-end border-t pt-5">
        <Link href={`/agent/${next.id}`} className="inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm font-medium hover-elevate" data-testid="link-next-agent">
          Next: {next.name} <span className="text-muted-foreground">· {next.role}</span>
          <Icons.ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
