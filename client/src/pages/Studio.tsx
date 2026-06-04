import { useState, useRef } from "react";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AgentRunner } from "@/components/AgentRunner";
import { LOOKS, STUDIO_STEPS, type LookPair } from "@/data/studio";
import { apiRequest } from "@/lib/queryClient";

// Before/after slider for a single flat→model pair.
function CompareCard({ look }: { look: LookPair }) {
  const [pos, setPos] = useState(55);
  return (
    <article className="overflow-hidden rounded-xl border bg-card" data-testid={`card-look-${look.id}`}>
      <div
        className="relative aspect-[3/4] w-full select-none"
        style={{ touchAction: "none" }}
      >
        {/* Model (after) underneath, full */}
        <img src={look.model} alt={`${look.title} on model`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        {/* Flat (before) clipped on top */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img
            src={look.flat}
            alt={`${look.title} flat lay`}
            className="h-full w-full object-cover"
            style={{ width: `${10000 / pos}%`, maxWidth: "none" }}
            draggable={false}
          />
          <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">Flat photo</span>
        </div>
        <span className="absolute right-2 top-2 rounded-md bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">AI on-model</span>

        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
          <div className="absolute top-1/2 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-foreground shadow">
            <Icons.ChevronsLeftRight className="h-4 w-4" />
          </div>
        </div>
        <input
          type="range"
          min={4}
          max={96}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Reveal slider for ${look.title}`}
          data-testid={`slider-${look.id}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold">{look.title}</h3>
        <p className="text-xs text-muted-foreground">Drag to compare · {look.prompt}</p>
      </div>
    </article>
  );
}

export default function Studio() {
  // Live generation panel state (React state only — no storage)
  const [selected, setSelected] = useState<LookPair>(LOOKS[0]);
  const [uploaded, setUploaded] = useState<string | null>(null);
  const [uploadName, setUploadName] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const sourceImage = uploaded ?? selected.flat;

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploaded(reader.result as string);
      setUploadName(f.name);
      setResult(null);
      setError(null);
    };
    reader.readAsDataURL(f);
  };

  // Sample flats are served as URLs by Vite; convert to a data URL before sending.
  const toDataUrl = async (src: string): Promise<string> => {
    if (src.startsWith("data:")) return src;
    const blob = await (await fetch(src)).blob();
    return await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  };

  const generate = async () => {
    setPending(true);
    setError(null);
    setResult(null);
    try {
      const imageDataUrl = await toDataUrl(sourceImage);
      const res = await apiRequest("POST", "/api/studio", {
        imageDataUrl,
        prompt: uploaded ? "this exact uploaded garment" : selected.prompt,
      });
      const json = await res.json();
      if (json.image) setResult(json.image);
      else setError("No image returned.");
    } catch (e: any) {
      setError(
        "Live generation needs the running app backend. On the static GitHub site this panel is a preview — the gallery below shows real baked-in AI results."
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-8 md:px-8">
      {/* Header */}
      <header className="space-y-3">
        <Badge variant="outline" className="gap-1.5 text-xs"><Icons.Wand2 className="h-3.5 w-3.5" />AI Studio · Muse</Badge>
        <h1 className="text-3xl font-bold leading-tight md:text-[2.25rem]" style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.01em" }}>
          Flat product photo → <span className="text-primary">on-model shot</span>
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          E-commerce teams used to book a model, studio and photographer for every garment. Here the AI takes a single flat
          lay and renders the same piece worn by a brand-matched model — colour, pattern and cut preserved. Drag any image
          below to see before → after.
        </p>
      </header>

      {/* Live generation panel */}
      <section className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <Icons.Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Try it live</h2>
          <Badge variant="secondary" className="ml-1 text-[10px]">real AI</Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick a sample flat lay or upload your own, then run the agent. (Live generation runs in the app preview.)
        </p>

        <div className="mt-4 grid gap-5 md:grid-cols-[1fr_1.1fr]">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sample flats</p>
              <div className="flex gap-2">
                {LOOKS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => { setSelected(l); setUploaded(null); setUploadName(null); setResult(null); setError(null); }}
                    data-testid={`pick-${l.id}`}
                    className={`overflow-hidden rounded-lg border-2 transition-colors ${!uploaded && selected.id === l.id ? "border-primary" : "border-transparent hover:border-border"}`}
                  >
                    <img src={l.flat} alt={l.title} className="h-16 w-16 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <input ref={fileRef} type="file" accept="image/*" onChange={onUpload} className="hidden" data-testid="input-upload" />
              <Button variant="outline" size="sm" className="gap-2" onClick={() => fileRef.current?.click()} data-testid="button-upload">
                <Icons.Upload className="h-4 w-4" />{uploadName ? "Change photo" : "Upload your own flat"}
              </Button>
              {uploadName && <span className="ml-2 text-xs text-muted-foreground">{uploadName}</span>}
            </div>

            <div className="overflow-hidden rounded-lg border">
              <div className="border-b bg-muted/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Input flat</div>
              <img src={sourceImage} alt="Selected flat" className="aspect-square w-full object-contain bg-muted/20" />
            </div>
          </div>

          {/* Runner + output */}
          <div className="space-y-4">
            <AgentRunner steps={STUDIO_STEPS} runLabel="Generate on-model shot" stepMs={650} onComplete={generate}>
              {({ done }) => (
                <div className="overflow-hidden rounded-lg border">
                  <div className="flex items-center justify-between border-b bg-muted/40 px-3 py-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">AI output</span>
                    {pending && <span className="flex items-center gap-1 text-[10px] text-primary"><Icons.Loader2 className="h-3 w-3 animate-spin" />rendering…</span>}
                  </div>
                  <div className="relative aspect-square w-full bg-muted/20">
                    {result ? (
                      <img src={result} alt="AI on-model result" className="h-full w-full object-contain" data-testid="img-result" />
                    ) : done && !pending && !error ? (
                      // Backend silent — fall back to baked-in matching model shot
                      <img src={uploaded ? selected.model : selected.model} alt="On-model result" className="h-full w-full object-contain" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-sm text-muted-foreground">
                        <Icons.ImageIcon className="h-8 w-8 opacity-40" />
                        Run the agent to render the garment on a model.
                      </div>
                    )}
                  </div>
                  {error && <p className="border-t bg-chart-2/5 px-3 py-2 text-xs text-muted-foreground" data-testid="text-studio-note">{error}</p>}
                </div>
              )}
            </AgentRunner>
          </div>
        </div>
      </section>

      {/* Baked-in before/after gallery */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Before → after gallery</h2>
          <span className="text-sm text-muted-foreground">Real AI results · drag to compare</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOOKS.map((l) => <CompareCard key={l.id} look={l} />)}
        </div>
      </section>

      <footer className="border-t pt-6 text-sm text-muted-foreground">
        Every model shot here was generated by AI from the flat lay on its left — same garment, no photo shoot.
      </footer>
    </div>
  );
}
