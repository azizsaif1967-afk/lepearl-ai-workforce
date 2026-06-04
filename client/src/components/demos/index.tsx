import { useState, useMemo } from "react";
import { AgentRunner, CountUp } from "@/components/AgentRunner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  CANDIDATES, STOCK, SAMPLE_INVOICE, LOCATIONS, SIZES, COLOURS, SALES_MATRIX, STOCK_MATRIX,
  WHATSAPP_SCRIPT, MARKETING_CHANNELS, SHIPMENTS, DESIGN_TRENDS, APP_SCREENS, WEB_STEPS,
} from "@/data/datasets";
import {
  Trophy, ArrowRight, Star, Check, AlertTriangle, FileCheck, Send, Sparkles, Truck,
  CheckCircle2, Clock, Smartphone, Code2, Palette, TrendingUp, TrendingDown,
} from "lucide-react";

const aed = (n: number) => "AED " + Math.round(n).toLocaleString();

// ============ 1. STORE FEASIBILITY ============
function FeasibilityDemo() {
  const [run, setRun] = useState(false);
  const scored = useMemo(() => {
    const maxRent = Math.max(...LOCATIONS.map((l) => l.rentAED));
    const maxFoot = Math.max(...LOCATIONS.map((l) => l.footfall));
    return LOCATIONS.map((l) => {
      const foot = (l.footfall / maxFoot) * 100;
      const rent = (1 - l.rentAED / maxRent) * 100;
      const comp = (1 - l.competitors / 8) * 100;
      const score = Math.round(foot * 0.3 + l.familyIndex * 0.3 + rent * 0.25 + comp * 0.15);
      return { ...l, score };
    }).sort((a, b) => b.score - a.score);
  }, []);
  const steps = [
    { label: "Loading 4 candidate locations", detail: "Oman, KSA, UAE malls" },
    { label: "Scoring footfall & family-fit", detail: "demographic match for family fashion" },
    { label: "Weighing rent and competition", detail: "lower rent + fewer rivals = higher score" },
    { label: "Ranking and choosing a winner" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Score locations">
      {() => run && (
        <div className="space-y-2 pt-2">
          {scored.map((l, i) => (
            <div key={l.id} className={`flex items-center gap-3 rounded-lg border p-3 ${i === 0 ? "border-chart-3/50 bg-chart-3/5" : "bg-card"}`}>
              <span className="text-lg font-bold text-muted-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-medium">{l.name}</span>
                  <Badge variant="outline" className="shrink-0 text-xs">{l.country}</Badge>
                  {i === 0 && <Badge className="shrink-0 gap-1 bg-chart-3 text-white"><Trophy className="h-3 w-3" />Go</Badge>}
                </div>
                <p className="text-xs text-muted-foreground">{l.footfall}k footfall · {aed(l.rentAED)}/mo · {l.competitors} rivals</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary" style={{ fontVariantNumeric: "tabular-nums" }}>{l.score}</div>
                <div className="text-xs text-muted-foreground">/ 100</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 2. FINANCIAL MODEL ============
function FinanceDemo() {
  const [run, setRun] = useState(false);
  // model the winning store (Barka)
  const footfall = 150000, conv = 0.06, basket = 95;
  const revenue = footfall * conv * basket; // monthly
  const cogs = revenue * 0.55, rent = 18000, staff = 22000, other = 9000;
  const profit = revenue - cogs - rent - staff - other;
  const setupCost = 240000;
  const breakeven = Math.ceil(setupCost / profit);
  const steps = [
    { label: "Importing winning store profile", detail: "Barka New Souq, 140 sqm" },
    { label: "Projecting monthly revenue", detail: "footfall × 6% conversion × AED 95 basket" },
    { label: "Deducting COGS, rent, staff", detail: "55% COGS + fixed costs" },
    { label: "Computing profit & break-even" },
  ];
  const rows = [
    { k: "Monthly revenue", v: revenue, pos: true },
    { k: "Cost of goods (55%)", v: -cogs },
    { k: "Rent", v: -rent },
    { k: "Staff (4)", v: -staff },
    { k: "Utilities + marketing", v: -other },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Build the model">
      {() => run && (
        <div className="space-y-3 pt-2">
          <div className="overflow-hidden rounded-lg border">
            {rows.map((r) => (
              <div key={r.k} className="flex items-center justify-between border-b px-3.5 py-2 text-sm last:border-0">
                <span className="text-muted-foreground">{r.k}</span>
                <span className={`font-medium ${r.v < 0 ? "text-destructive" : ""}`} style={{ fontVariantNumeric: "tabular-nums" }}>{aed(r.v)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between bg-chart-3/10 px-3.5 py-2.5 font-semibold">
              <span>Net profit / month</span>
              <span className="text-chart-3" style={{ fontVariantNumeric: "tabular-nums" }}>{aed(profit)}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-card p-3 text-center">
              <p className="text-xs text-muted-foreground">Setup cost</p>
              <p className="mt-1 text-xl font-bold"><CountUp value={setupCost} prefix="AED " /></p>
            </div>
            <div className="rounded-lg border border-primary/40 bg-primary/5 p-3 text-center">
              <p className="text-xs text-muted-foreground">Break-even</p>
              <p className="mt-1 text-xl font-bold text-primary"><CountUp value={breakeven} suffix=" months" /></p>
            </div>
          </div>
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 3. CV SCREENING ============
function CvDemo() {
  const [run, setRun] = useState(false);
  const ranked = useMemo(() => {
    return CANDIDATES.filter((c) => c.role !== "Sales Associate" || true)
      .map((c) => {
        let s = 0;
        if (c.retailExp) s += 35;
        s += Math.min(c.years, 8) * 4;
        if (c.arabic) s += 18;
        if (c.skills.some((k) => /leadership|merchandising|p&l|hiring/i.test(k))) s += 15;
        return { ...c, score: Math.min(100, s) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, []);
  const steps = [
    { label: "Reading 8 CVs", detail: "PDF + scanned documents" },
    { label: "Extracting skills & languages", detail: "structured parse" },
    { label: "Scoring vs Store Manager rubric", detail: "retail + Arabic + leadership" },
    { label: "Removing name/age/photo bias" },
    { label: "Ranking the shortlist" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={600} onComplete={() => setRun(true)} runLabel="Screen 8 CVs">
      {() => run && (
        <div className="space-y-2 pt-2">
          {ranked.map((c, i) => (
            <div key={c.id} className={`rounded-lg border p-3 ${i === 0 ? "border-chart-3/50 bg-chart-3/5" : "bg-card"}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{c.name.split(" ").map((n) => n[0]).join("")}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium">{c.name}</span>
                    {i === 0 && <Badge className="shrink-0 gap-1 bg-chart-3 text-white"><Star className="h-3 w-3" />Top pick</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground">{c.years}y · {c.languages.join(", ")}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary" style={{ fontVariantNumeric: "tabular-nums" }}>{c.score}</div>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{c.note}</p>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 4. INVENTORY / PURCHASE ORDER ============
function InventoryDemo() {
  const [run, setRun] = useState(false);
  const low = useMemo(() => STOCK.filter((s) => s.onHand < s.reorderPoint), []);
  const bySupplier = useMemo(() => {
    const m: Record<string, typeof STOCK> = {};
    low.forEach((s) => { (m[s.supplier] ||= []).push(s); });
    return m;
  }, [low]);
  const steps = [
    { label: "Scanning 7 SKUs across stores", detail: "live on-hand counts" },
    { label: "Comparing to reorder points", detail: "safety stock + lead-time demand" },
    { label: `Flagging ${low.length} low-stock SKUs` },
    { label: "Grouping by supplier into POs" },
    { label: "Drafting purchase orders for approval" },
  ];
  const reorderQty = (s: typeof STOCK[number]) => Math.ceil(s.weeklySales * (s.leadDays / 7) + s.reorderPoint - s.onHand);
  return (
    <AgentRunner steps={steps} stepMs={620} onComplete={() => setRun(true)} runLabel="Check stock">
      {() => run && (
        <div className="space-y-3 pt-2">
          {Object.entries(bySupplier).map(([sup, items]) => {
            const total = items.reduce((a, s) => a + reorderQty(s) * s.cost, 0);
            return (
              <div key={sup} className="overflow-hidden rounded-lg border bg-card">
                <div className="flex items-center justify-between bg-muted/50 px-3.5 py-2">
                  <span className="flex items-center gap-2 text-sm font-semibold"><FileCheck className="h-4 w-4 text-primary" />PO → {sup}</span>
                  <Badge variant="outline" style={{ fontVariantNumeric: "tabular-nums" }}>{aed(total)}</Badge>
                </div>
                {items.map((s) => (
                  <div key={s.sku} className="flex items-center justify-between border-b px-3.5 py-2 text-sm last:border-0">
                    <div>
                      <span className="font-medium">{s.product}</span>
                      <span className="ml-2 text-xs text-destructive">{s.onHand} left · reorder at {s.reorderPoint}</span>
                    </div>
                    <span className="text-muted-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>order {reorderQty(s)}</span>
                  </div>
                ))}
              </div>
            );
          })}
          <Button size="sm" className="gap-2"><Check className="h-4 w-4" />Approve all POs</Button>
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 5. ERP DATA ENTRY ============
function ErpDemo() {
  const [run, setRun] = useState(false);
  const p = SAMPLE_INVOICE.parsed;
  const steps = [
    { label: "Receiving supplier invoice", detail: "MIN-2026-04417 (PDF scan)" },
    { label: "Running OCR on every line" },
    { label: "Mapping to ERP fields", detail: "vendor, PO ref, line items, totals" },
    { label: "Matching against PO-LP-10231" },
    { label: "Posting to ERP — no typing" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={620} onComplete={() => setRun(true)} runLabel="Process invoice">
      {() => (
        <div className="grid gap-3 pt-2 md:grid-cols-2">
          <div className="rounded-lg border bg-muted/40 p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Raw invoice</p>
            <pre className="overflow-x-auto whitespace-pre-wrap text-[11px] leading-relaxed text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>{SAMPLE_INVOICE.raw}</pre>
          </div>
          {run && (
            <div className="rounded-lg border border-chart-3/40 bg-chart-3/5 p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-chart-3"><Check className="h-3.5 w-3.5" />Posted to ERP</p>
              <dl className="space-y-1 text-sm">
                {[["Vendor", p.vendor], ["Invoice #", p.invoiceNo], ["Date", p.date], ["PO ref", p.poRef], ["Currency", p.currency], ["Total", p.total.toFixed(2)], ["Terms", p.terms]].map(([k, v]) => (
                  <div key={k as string} className="flex justify-between gap-3 border-b border-chart-3/15 py-1 last:border-0">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium" style={{ fontVariantNumeric: "tabular-nums" }}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-chart-3">✓ {p.lines.length} line items matched PO. Maths verified.</p>
            </div>
          )}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 6. WHATSAPP CRM ============
function CrmDemo() {
  const [shown, setShown] = useState(0);
  const steps = WHATSAPP_SCRIPT.map((m) => ({
    label: m.from === "customer" ? "Customer message" : "Agent replies instantly",
    detail: m.tag,
  }));
  return (
    <AgentRunner steps={steps} stepMs={900} runLabel="Start conversation"
      onComplete={() => setShown(WHATSAPP_SCRIPT.length)}>
      {({ running }) => (
        <div className="space-y-2 rounded-xl border bg-muted/30 p-3 pt-3" style={{ minHeight: 220 }}>
          {WHATSAPP_SCRIPT.map((m, i) => (
            <div key={i} className={`flex ${m.from === "customer" ? "justify-start" : "justify-end"} ${(running || shown) ? "" : "opacity-100"}`}>
              <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "customer" ? "rounded-tl-sm bg-card border" : "rounded-tr-sm bg-chart-3 text-white"}`}>
                {m.text}
                {m.tag && <span className="mt-1 block text-[10px] opacity-80">{m.tag}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 7. MARKETING MULTI-CHANNEL ============
function MarketingDemo() {
  const [run, setRun] = useState(false);
  const steps = [
    { label: "Input: 'Eid kids collection — 20% off'" },
    { label: "Generating copy + creative per channel" },
    { label: "Optimising for SEO · AEO · GEO" },
    { label: "Publishing everywhere at once" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Launch campaign">
      {() => run && (
        <div className="grid grid-cols-2 gap-2.5 pt-2 sm:grid-cols-3">
          {MARKETING_CHANNELS.map((c, i) => (
            <div key={c.name} className="rounded-lg border bg-card p-3" style={{ animation: `fadein .4s ${i * 0.08}s both` }}>
              <div className="flex items-center gap-2">
                <Send className="h-3.5 w-3.5 text-chart-3" />
                <span className="text-sm font-medium">{c.name}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{c.out}</p>
              <Badge variant="outline" className="mt-2 gap-1 text-[10px] text-chart-3"><Check className="h-2.5 w-2.5" />Published</Badge>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 8. WEBSITE BUILDER (vibe code) ============
function WebDemo() {
  const [run, setRun] = useState(false);
  const steps = WEB_STEPS.map((s) => ({ label: s }));
  return (
    <AgentRunner steps={steps} stepMs={620} onComplete={() => setRun(true)} runLabel="Build the page">
      {() => run && (
        <div className="rounded-xl border bg-card p-3 pt-3">
          <div className="mb-2 flex items-center gap-1.5 border-b pb-2">
            <Code2 className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>le-pearl.com/eid</span>
            <Badge className="ml-auto gap-1 bg-chart-3 text-white text-[10px]"><Check className="h-2.5 w-2.5" />Live</Badge>
          </div>
          <div className="space-y-2">
            <div className="rounded bg-gradient-to-r from-primary to-chart-4 p-4 text-center text-white">
              <p style={{ fontFamily: "var(--font-serif)" }} className="text-lg font-semibold">Eid Kids Collection</p>
              <p className="text-xs opacity-90">20% off · Shop now</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded bg-muted" />)}
            </div>
          </div>
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 9. APP DEV ============
function AppDemo() {
  const [run, setRun] = useState(false);
  const steps = [
    { label: "Brief: Le Pearl loyalty app" },
    { label: "Scaffolding screens & navigation" },
    { label: "Wiring points & offers APIs" },
    { label: "Generating tests + build" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Build the app">
      {() => run && (
        <div className="space-y-2 pt-2">
          {APP_SCREENS.map((s, i) => (
            <div key={s.name} className="flex items-center gap-3 rounded-lg border bg-card px-3.5 py-2.5" style={{ animation: `fadein .4s ${i * 0.08}s both` }}>
              <Smartphone className="h-4 w-4 text-primary" />
              <span className="flex-1 text-sm font-medium">{s.name}</span>
              {s.status === "done" && <Badge className="gap-1 bg-chart-3 text-white text-[10px]"><Check className="h-2.5 w-2.5" />Done</Badge>}
              {s.status === "building" && <Badge variant="outline" className="gap-1 text-[10px] text-chart-2">Building…</Badge>}
              {s.status === "queued" && <Badge variant="outline" className="text-[10px] text-muted-foreground">Queued</Badge>}
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 10. FASHION DESIGN ============
function DesignDemo() {
  const [run, setRun] = useState(false);
  const steps = [
    { label: "Reading trend + sell-through signals" },
    { label: "Ranking concepts by real demand" },
    { label: "Generating design concepts" },
    { label: "Recommending produce / reduce" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Generate concepts">
      {() => run && (
        <div className="space-y-2 pt-2">
          {DESIGN_TRENDS.map((t, i) => {
            const up = t.strength >= 50;
            return (
              <div key={t.signal} className="rounded-lg border bg-card p-3" style={{ animation: `fadein .4s ${i * 0.08}s both` }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-medium"><Palette className="h-3.5 w-3.5 text-primary" />{t.signal}</span>
                  <Badge className={`gap-1 text-[10px] text-white ${up ? "bg-chart-3" : "bg-destructive"}`}>
                    {up ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}{t.action}
                  </Badge>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full ${up ? "bg-chart-3" : "bg-destructive"}`} style={{ width: `${t.strength}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 11. PROCUREMENT ============
function ProcurementDemo() {
  const [run, setRun] = useState(false);
  const suppliers = [
    { name: "Surat Mills (IN)", price: 3.1, lead: 24, rel: 82 },
    { name: "Minoti (UK)", price: 4.6, lead: 21, rel: 95 },
    { name: "Bangkok Co (TH)", price: 3.6, lead: 16, rel: 88 },
  ];
  const scored = suppliers.map((s) => {
    const landed = s.price * 1.25 + s.lead * 0.02; // simplistic landed cost proxy
    const score = Math.round((1 / landed) * 60 + s.rel * 0.4 + (30 - s.lead));
    return { ...s, landed, score };
  }).sort((a, b) => b.score - a.score);
  const steps = [
    { label: "Collecting 3 supplier quotes" },
    { label: "Computing landed cost", detail: "price + freight + duty + lead risk" },
    { label: "Scoring cost · lead · reliability" },
    { label: "Recommending best supplier" },
  ];
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Compare suppliers">
      {() => run && (
        <div className="space-y-2 pt-2">
          {scored.map((s, i) => (
            <div key={s.name} className={`flex items-center gap-3 rounded-lg border p-3 ${i === 0 ? "border-chart-3/50 bg-chart-3/5" : "bg-card"}`}>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{s.name}</span>
                  {i === 0 && <Badge className="gap-1 bg-chart-3 text-white text-[10px]"><Check className="h-2.5 w-2.5" />Best value</Badge>}
                </div>
                <p className="text-xs text-muted-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>${s.price}/unit · {s.lead}d lead · {s.rel}% reliable</p>
              </div>
              <div className="text-lg font-bold text-primary" style={{ fontVariantNumeric: "tabular-nums" }}>{s.score}</div>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 12. LOGISTICS ============
function LogisticsDemo() {
  const [run, setRun] = useState(false);
  const steps = [
    { label: "Connecting to 4 carrier feeds" },
    { label: "Plotting live shipment positions" },
    { label: "Predicting ETAs" },
    { label: "Flagging delays before stockout" },
  ];
  const statusColor: Record<string, string> = {
    "On time": "text-chart-3", Delivered: "text-chart-3", Delayed: "text-destructive", Customs: "text-chart-2",
  };
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Track shipments">
      {() => run && (
        <div className="space-y-3 pt-2">
          {SHIPMENTS.map((s, i) => (
            <div key={s.id} className="rounded-lg border bg-card p-3" style={{ animation: `fadein .4s ${i * 0.08}s both` }}>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium"><Truck className="h-3.5 w-3.5 text-primary" />{s.id}</span>
                <span className={`flex items-center gap-1 text-xs font-medium ${statusColor[s.status]}`}>
                  {s.status === "Delivered" ? <CheckCircle2 className="h-3 w-3" /> : s.status === "Delayed" ? <AlertTriangle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                  {s.status}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.from} → {s.to} · {s.carrier} · ETA {s.eta}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full ${s.status === "Delayed" ? "bg-destructive" : "bg-chart-3"}`} style={{ width: `${s.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </AgentRunner>
  );
}

// ============ 13. SALES ANALYTICS — SIZE × COLOUR MATRIX ============
function AnalyticsDemo() {
  const [run, setRun] = useState(false);
  const max = Math.max(...SALES_MATRIX.flat());
  const steps = [
    { label: "Aggregating sales by size × colour", detail: "Girls Floral Dress, last 4 weeks" },
    { label: "Comparing sold vs stock on hand" },
    { label: "Building the heatmap" },
    { label: "Recommending buy adjustments" },
  ];
  // recommendations: where sold high but stock low = buy more; sold low stock high = buy less
  const recs: { text: string; type: "more" | "less" }[] = [];
  COLOURS.forEach((c, ci) => SIZES.forEach((sz, si) => {
    const sold = SALES_MATRIX[ci][si], stock = STOCK_MATRIX[ci][si];
    if (sold > 60 && stock < sold * 0.5) recs.push({ text: `Buy more ${c} ${sz} — selling fast, low stock`, type: "more" });
    if (sold < 15 && stock > 35) recs.push({ text: `Cut ${c} ${sz} — slow seller, overstocked`, type: "less" });
  }));
  return (
    <AgentRunner steps={steps} stepMs={650} onComplete={() => setRun(true)} runLabel="Analyse matrix">
      {() => run && (
        <div className="space-y-3 pt-2">
          <div className="overflow-x-auto">
            <table className="text-sm" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead>
                <tr>
                  <th className="p-1.5 text-left text-xs font-medium text-muted-foreground">Colour \ Size</th>
                  {SIZES.map((s) => <th key={s} className="p-1.5 text-center text-xs font-medium text-muted-foreground">{s}</th>)}
                </tr>
              </thead>
              <tbody>
                {COLOURS.map((c, ci) => (
                  <tr key={c}>
                    <td className="whitespace-nowrap p-1.5 text-xs font-medium">{c}</td>
                    {SIZES.map((s, si) => {
                      const v = SALES_MATRIX[ci][si];
                      const intensity = v / max;
                      return (
                        <td key={s} className="p-0.5">
                          <div className="flex h-9 w-12 items-center justify-center rounded text-xs font-semibold"
                            style={{ background: `hsl(322 50% ${92 - intensity * 50}%)`, color: intensity > 0.5 ? "white" : "hsl(308 42% 26%)" }}>
                            {v}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-1.5">
            {recs.slice(0, 5).map((r, i) => (
              <div key={i} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${r.type === "more" ? "border-chart-3/40 bg-chart-3/5" : "border-destructive/30 bg-destructive/5"}`}>
                {r.type === "more" ? <TrendingUp className="h-3.5 w-3.5 text-chart-3" /> : <TrendingDown className="h-3.5 w-3.5 text-destructive" />}
                <span>{r.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </AgentRunner>
  );
}

export const DEMOS: Record<string, () => JSX.Element> = {
  feasibility: FeasibilityDemo,
  finance: FinanceDemo,
  cv: CvDemo,
  inventory: InventoryDemo,
  erp: ErpDemo,
  crm: CrmDemo,
  marketing: MarketingDemo,
  web: WebDemo,
  app: AppDemo,
  design: DesignDemo,
  procurement: ProcurementDemo,
  logistics: LogisticsDemo,
  analytics: AnalyticsDemo,
};
