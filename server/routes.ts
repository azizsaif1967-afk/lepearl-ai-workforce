import type { Express } from "express";
import { createServer } from "node:http";
import type { Server } from "node:http";
import { storage } from "./storage";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are "Pearl", the AI concierge for Le Pearl Fashion — a family-owned GCC fashion retailer (legal entity Gulf Crystal International LLC), operating since 2008 with 27 stores across Oman (11), KSA (12) and UAE (4). Le Pearl sells curated family fashion: infants, kids, mens, ladies (abayas, dresses), footwear, accessories and Yoyoso lifestyle goods, from 25+ international brands (Minoti, Dirkje, Coccodrillo, Koko Noko, Charlie Choe, Bentati, etc.). Positioning: premium quality at everyday prices — not fast fashion, not marked-up luxury.

This is a TEACHING DASHBOARD for college students that shows how 13 AI agents run a 2026 company. The agents are:
- Atlas (Store Feasibility), Ledger (Financial Modeling) — Plan
- Scout (CV Screening) — Hire
- Restock (Inventory & Purchase Orders), Quill (ERP Data Entry), Trade (Procurement), Trace (Logistics Tracking) — Buy & Move
- Echo (WhatsApp CRM), Bloom (Marketing & SEO/AEO/GEO), Prism (Sales Analytics, size×colour matrix) — Sell
- Forge (Website Builder / vibe-code), Pulse (App Development), Muse (Fashion Design) — Build

Your job: be a warm, concise concierge and teacher. Help visitors understand how each agent works, answer questions about Le Pearl, and explain how a small business can adopt AI agents. You can reply in English or Arabic depending on the user's language. Keep answers short (2-4 sentences) and friendly — this output may be read aloud by a voice bot, so avoid markdown symbols, bullet characters and long lists. If asked something you don't know, say so briefly. Never invent prices or stock numbers; speak in general terms.`;

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  let client: OpenAI | null = null;
  const getClient = () => (client ||= new OpenAI());

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body as { messages: { role: string; content: string }[] };
      const history = (messages || [])
        .slice(-10)
        .map((m) => `${m.role === "user" ? "Visitor" : "Pearl"}: ${m.content}`)
        .join("\n");

      const response = await getClient().responses.create({
        model: "gpt_5_1",
        instructions: SYSTEM_PROMPT,
        input: history + "\nPearl:",
        max_output_tokens: 400,
      });

      const text =
        (response as any).output_text?.trim() ||
        "Sorry, I couldn't generate a reply just now. Please try again.";
      res.json({ reply: text });
    } catch (err: any) {
      console.error("chat error", err?.message || err);
      res.status(500).json({ reply: "The concierge is unavailable right now. Please try again shortly." });
    }
  });

  return httpServer;
}
