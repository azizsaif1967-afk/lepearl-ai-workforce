import { useState } from "react";
import * as Icons from "lucide-react";
import * as Si from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AgentRunner } from "@/components/AgentRunner";
import { CHANNELS, SAMPLE_CAPTIONS, PUBLISH_STEPS } from "@/data/social";
import modelDress from "@/assets/studio/model-dress.jpg";

function ChannelIcon({ name, className, style }: { name: string; className?: string; style?: React.CSSProperties }) {
  const C = (Si as any)[name] ?? Icons.Share2;
  return <C className={className} style={style} />;
}

const captionFor = (id: string) => SAMPLE_CAPTIONS.find((c) => c.channel === id)?.text ?? "";

export default function Social() {
  const [published, setPublished] = useState(false);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-8 md:px-8">
      {/* Header */}
      <header className="space-y-3">
        <Badge variant="outline" className="gap-1.5 text-xs"><Icons.Megaphone className="h-3.5 w-3.5" />Marketing · Bloom</Badge>
        <h1 className="text-3xl font-bold leading-tight md:text-[2.25rem]" style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.01em" }}>
          One idea → <span className="text-primary">every channel</span>, one click
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          A marketer used to write, resize and post a campaign per platform by hand. Here one product drop fans out to six
          channels — each with a caption, hashtags and format tuned to that platform — published together with a single tap.
        </p>
      </header>

      {/* Campaign card */}
      <section className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
        <div className="overflow-hidden rounded-xl border bg-card">
          <img src={modelDress} alt="Daisy Tiered Girls Dress" className="aspect-square w-full object-cover" />
          <div className="p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Campaign asset</p>
            <h2 className="mt-0.5 font-semibold">New In: Daisy Tiered Girls Dress</h2>
            <p className="mt-1 text-sm text-muted-foreground">Le Pearl Fashion · floral kidswear drop · all 27 stores + online</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CHANNELS.map((c) => (
                <span key={c.id} className="flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]">
                  <ChannelIcon name={c.icon} className="h-3 w-3" style={{ color: c.brand }} />{c.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Runner */}
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-2">
            <Icons.Rocket className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Publish to all channels</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Watch the agent tailor and schedule each post, then push live everywhere at once.
          </p>
          <div className="mt-4">
            <AgentRunner
              steps={PUBLISH_STEPS}
              runLabel="Publish everywhere"
              stepMs={750}
              onComplete={() => setPublished(true)}
            >
              {({ done, running }) => {
                if (!running && !done) { if (published) setPublished(false); return null; }
                return (
                  <div className="mt-2 rounded-lg border bg-muted/30 p-3 text-sm">
                    {done ? (
                      <span className="flex items-center gap-2 font-medium text-chart-3">
                        <Icons.CheckCircle2 className="h-4 w-4" />Live on {CHANNELS.length} channels · 119.9k combined reach
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Icons.Loader2 className="h-4 w-4 animate-spin text-primary" />Pushing to all channels…
                      </span>
                    )}
                  </div>
                );
              }}
            </AgentRunner>
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            Demo only — no real posts are sent. In production this connects to each platform's publishing API.
          </p>
        </div>
      </section>

      {/* Per-channel previews */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Per-channel previews</h2>
          <span className="text-sm text-muted-foreground">{published ? "Published" : "Draft"}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((c) => (
            <article key={c.id} className="flex flex-col overflow-hidden rounded-xl border bg-card" data-testid={`card-channel-${c.id}`}>
              <div className="flex items-center gap-2 border-b px-3 py-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md" style={{ backgroundColor: `${c.brand}1a` }}>
                  <ChannelIcon name={c.icon} className="h-4 w-4" style={{ color: c.brand === "#FFFC00" ? "#B59B00" : c.brand }} />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-[10px] text-muted-foreground">{c.format} · {c.audience} reach</p>
                </div>
                {published && <Icons.CheckCircle2 className="ml-auto h-4 w-4 text-chart-3" />}
              </div>
              <img src={modelDress} alt={`${c.name} preview`} className="aspect-square w-full object-cover" />
              <p className="flex-1 p-3 text-xs leading-relaxed text-muted-foreground">{captionFor(c.id)}</p>
              <div className="flex items-center justify-between border-t px-3 py-2 text-[11px]">
                <span className={published ? "font-medium text-chart-3" : "text-muted-foreground"}>
                  {published ? "● Published" : "○ Scheduled"}
                </span>
                <span className="text-muted-foreground">GST 7:00 PM</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t pt-6 text-sm text-muted-foreground">
        Captions, formats and timing are generated per platform from one campaign brief — what used to take half a day.
      </footer>
    </div>
  );
}
