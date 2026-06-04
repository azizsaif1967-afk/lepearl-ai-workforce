# Le Pearl — AI Workforce Dashboard

A teaching dashboard that shows how **13 AI agents** run a modern GCC fashion retailer
in 2026. Built for [Le Pearl Fashion](https://le-pearl.com) (legal entity Gulf Crystal
International LLC) — family-owned since 2008, with 27 stores across Oman, KSA and the UAE,
395+ products and 50,000+ families served.

## What's inside

| Flow | What it demonstrates |
| ---- | -------------------- |
| **Overview** | Top-category nav hub — jump into any flow in one click |
| **Storefront + Admin** | A simulated Shopify-style store and admin filled with real Le Pearl products |
| **AI Studio** | Flat-photo → on-model imagery. Pick a flat garment and watch the AI dress a catalogue model, with live before/after sliders |
| **Social Blast** | One-click multi-channel publishing across Instagram, TikTok, Facebook, X, Snapchat and Pinterest (simulated) |
| **Plan / Hire / Buy & Move / Sell / Build** | The 13 agents — Atlas, Ledger, Scout, Restock, Quill, Trade, Trace, Echo, Bloom, Prism, Forge, Pulse and Muse |
| **Pearl concierge** | Bilingual (EN/Arabic) AI voice + chat assistant |

## Live demo vs. static site

This repository can be browsed two ways:

- **GitHub Pages (static):** the full UI, all flows, and the **baked-in real-AI
  before/after gallery** in the Studio. The live generation panel and the voice
  concierge are previews here — a static host has no backend.
- **In-app preview (full backend):** real-time flat→model AI generation via
  `/api/studio` and the live bilingual concierge via `/api/chat`.

## Tech stack

React + Vite + TypeScript · Tailwind CSS + shadcn/ui · Express · hash routing (iframe-safe).
AI image generation uses an on-model catalogue prompt; the concierge uses an LLM chat backend.

## Develop locally

```bash
npm install
npm run dev      # Express + Vite on the same port
```

## Build

```bash
npm run build    # outputs static client to dist/public and bundles the server
```

---

© Gulf Crystal International LLC — Le Pearl Fashion. Teaching demo.
