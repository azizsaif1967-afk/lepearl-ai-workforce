import { Link } from "wouter";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { COMPANY, AGENTS, GROUPS } from "@/data/company";
import { CountUp } from "@/components/AgentRunner";

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as any)[name] ?? Icons.Circle;
  return <C className={className} />;
}

// Top category dashboard — one tile per major flow.
const NAV_TILES = [
  { href: "/store", icon: "ShoppingBag", title: "Shopify Storefront", desc: "Live store + admin filled with Le Pearl products" },
  { href: "/studio", icon: "Wand2", title: "AI Studio", desc: "Turn a flat product photo into an on-model shot" },
  { href: "/social", icon: "Megaphone", title: "Social Blast", desc: "One click publishes to every channel" },
  { href: "/agent/feasibility", icon: "Compass", title: "Plan", desc: "Site scoring + financial modeling agents" },
  { href: "/agent/cv", icon: "Users", title: "Hire", desc: "CV screening & shortlisting agent" },
  { href: "/agent/inventory", icon: "Truck", title: "Buy & Move", desc: "Inventory, procurement, ERP & logistics" },
  { href: "/agent/crm", icon: "MessageCircle", title: "Sell", desc: "CRM, marketing & sales analytics agents" },
  { href: "/agent/web", icon: "Code2", title: "Build", desc: "Website, app & design generation agents" },
];

export default function Overview() {
  const kpis = [
    { label: "Stores", value: COMPANY.stores, suffix: "" },
    { label: "Countries", value: COMPANY.countries, suffix: "" },
    { label: "Products online", value: COMPANY.productsOnline, suffix: "+" },
    { label: "AI agents", value: AGENTS.length, suffix: "" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-8 md:px-8">
      {/* Hero */}
      <section className="space-y-4">
        <Badge variant="outline" className="gap-1.5 text-xs"><Icons.GraduationCap className="h-3.5 w-3.5" />Teaching dashboard for students</Badge>
        <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-[2.5rem]" style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.01em" }}>
          How <span className="text-primary">{AGENTS.length} AI agents</span> run a real 2026 company
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Meet <strong className="text-foreground">{COMPANY.name}</strong> — a {COMPANY.legal} brand, {COMPANY.stores} fashion
          stores across the GCC since {COMPANY.since}. This is the same retailer, re-imagined for 2026: every department has an
          AI teammate. Click any agent to <strong className="text-foreground">watch it work on real data</strong>, see the time it
          saves, and read its operating procedure.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border bg-card p-4">
              <div className="text-2xl font-bold text-primary"><CountUp value={k.value} suffix={k.suffix} /></div>
              <div className="text-sm text-muted-foreground">{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Top category dashboard — quick nav across every flow */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Jump into a flow</h2>
          <span className="text-sm text-muted-foreground">Pick a category to explore</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_TILES.map((t) => (
            <Link key={t.href} href={t.href} data-testid={`tile-${t.href.replace(/\W/g, "")}`}>
              <article className="group flex h-full cursor-pointer flex-col gap-2 rounded-xl border bg-card p-4 hover-elevate" style={{ borderColor: "hsl(var(--border))" }}>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon name={t.icon} className="h-5 w-5" /></span>
                  <Icons.ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="font-semibold">{t.title}</h3>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* How to read this */}
      <section className="rounded-xl border border-chart-2/30 bg-chart-2/5 p-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><Icons.Lightbulb className="h-5 w-5 text-chart-2" />The big idea for 2026</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A 2026 company is not run by software you "use" — it's run by a <strong className="text-foreground">team of agents you direct</strong>.
          Each agent owns one repetitive workflow end-to-end: it reads inputs, makes a decision, and acts — with a human approving the
          important calls. The five groups below mirror how any business actually runs: <strong className="text-foreground">Plan, Hire, Buy &amp; Move, Sell, Build</strong>.
        </p>
      </section>

      {/* Agents grouped */}
      {GROUPS.map((g) => {
        const list = AGENTS.filter((a) => a.group === g.key);
        return (
          <section key={g.key} className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">{g.label}</h2>
              <span className="text-sm text-muted-foreground">{g.desc}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => (
                <Link key={a.id} href={`/agent/${a.id}`} data-testid={`card-agent-${a.id}`}>
                  <article className="group h-full cursor-pointer rounded-xl border bg-card p-4 hover-elevate">
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon name={a.icon} className="h-5 w-5" />
                      </div>
                      <Icons.ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <h3 className="mt-3 font-semibold">{a.name}</h3>
                    <p className="text-xs font-medium text-primary">{a.role}</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">{a.blurb}</p>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <footer className="border-t pt-6 text-sm text-muted-foreground">
        <p>
          Case study: <a href="https://le-pearl.com" target="_blank" rel="noreferrer" className="text-primary underline-offset-2 hover:underline">le-pearl.com</a>.
          AI workforce concept by <a href="https://azizsaif.com" target="_blank" rel="noreferrer" className="text-primary underline-offset-2 hover:underline">azizsaif.com / Stackbirds</a>.
          All agent runs here are simulated on sample data for learning — no live systems are touched.
        </p>
      </footer>
    </div>
  );
}
