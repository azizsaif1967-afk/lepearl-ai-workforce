import { useState, useEffect } from "react";
import { Switch, Route, Router, Link, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import * as Icons from "lucide-react";
import { Logo } from "@/components/Logo";
import { AGENTS, GROUPS } from "@/data/company";
import { VoiceBot } from "@/components/voicebot/voicebot";
import Overview from "@/pages/Overview";
import AgentPage from "@/pages/AgentPage";
import Storefront from "@/pages/Storefront";
import Studio from "@/pages/Studio";
import Social from "@/pages/Social";
import NotFound from "@/pages/not-found";

const COMMERCE = [
  { href: "/store", icon: "ShoppingBag", label: "Storefront", tag: "Shopify" },
  { href: "/studio", icon: "Wand2", label: "AI Studio", tag: "Flat→model" },
  { href: "/social", icon: "Megaphone", label: "Social Blast", tag: "1-click" },
];

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons as any)[name] ?? Icons.Circle;
  return <C className={className} />;
}

function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle theme"
      data-testid="button-theme"
      className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card text-muted-foreground hover-elevate"
    >
      {dark ? <Icons.Sun className="h-4 w-4" /> : <Icons.Moon className="h-4 w-4" />}
    </button>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const [loc] = useLocation();
  return (
    <nav className="flex h-full flex-col gap-1 overflow-y-auto bg-sidebar p-3 text-sidebar-foreground" style={{ overscrollBehavior: "contain" }}>
      <Link href="/" onClick={onNavigate} data-testid="link-home" className="mb-2 flex items-center gap-2.5 rounded-lg px-2 py-2">
        <span className="text-sidebar-primary"><Logo size={26} /></span>
        <span className="leading-tight">
          <span className="block text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>Le Pearl AI</span>
          <span className="block text-[10px] text-sidebar-foreground/60">2026 Workforce</span>
        </span>
      </Link>

      <Link href="/" onClick={onNavigate}
        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium hover-elevate ${loc === "/" ? "bg-sidebar-accent" : ""}`}>
        <Icons.LayoutDashboard className="h-4 w-4" />Overview
      </Link>

      <div className="mt-3">
        <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">Commerce</p>
        {COMMERCE.map((c) => {
          const active = loc === c.href;
          return (
            <Link key={c.href} href={c.href} onClick={onNavigate} data-testid={`nav-${c.href.slice(1)}`}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm hover-elevate ${active ? "bg-sidebar-accent font-medium" : "text-sidebar-foreground/85"}`}>
              <Icon name={c.icon} className="h-4 w-4 shrink-0" />
              <span className="truncate">{c.label}</span>
              <span className="ml-auto truncate text-[10px] text-sidebar-foreground/45">{c.tag}</span>
            </Link>
          );
        })}
      </div>

      {GROUPS.map((g) => (
        <div key={g.key} className="mt-3">
          <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">{g.label}</p>
          {AGENTS.filter((a) => a.group === g.key).map((a) => {
            const active = loc === `/agent/${a.id}`;
            return (
              <Link key={a.id} href={`/agent/${a.id}`} onClick={onNavigate} data-testid={`nav-${a.id}`}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm hover-elevate ${active ? "bg-sidebar-accent font-medium" : "text-sidebar-foreground/85"}`}>
                <Icon name={a.icon} className="h-4 w-4 shrink-0" />
                <span className="truncate">{a.name}</span>
                <span className="ml-auto truncate text-[10px] text-sidebar-foreground/45">{a.role.split(" ")[0]}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid h-[100dvh] grid-rows-[auto_1fr] overflow-hidden md:grid-cols-[260px_1fr] md:grid-rows-1">
      {/* Mobile top bar */}
      <header className="flex items-center justify-between border-b bg-card px-4 py-2.5 md:hidden">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <Logo size={24} />
          <span className="text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>Le Pearl AI</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card hover-elevate">
            {open ? <Icons.X className="h-5 w-5" /> : <Icons.Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden border-r md:block"><Sidebar /></aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[80%] max-w-[300px] border-r shadow-xl">
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      {/* Main scroll area */}
      <main className="relative overflow-y-auto" style={{ overscrollBehavior: "contain" }}>
        <div className="absolute right-5 top-4 z-10 hidden md:block"><ThemeToggle /></div>
        <Switch>
          <Route path="/" component={Overview} />
          <Route path="/store" component={Storefront} />
          <Route path="/studio" component={Studio} />
          <Route path="/social" component={Social} />
          <Route path="/agent/:id" component={AgentPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <VoiceBot />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router hook={useHashLocation}>
          <Shell />
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
