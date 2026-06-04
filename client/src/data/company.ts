// Le Pearl Fashion — real company data (from le-pearl.com)
// Used across the AI Agents dashboard as the case-study company.

export const COMPANY = {
  name: "Le Pearl Fashion",
  legal: "Gulf Crystal International LLC",
  since: 2008,
  tagline: "GCC's Curated Family Fashion House",
  stores: 27,
  countries: 3,
  productsOnline: 395,
  customers: "50,000+ families",
  brands: 25,
  segments: ["Infants", "Kids", "Mens", "Ladies", "Footwear", "Accessories", "Lifestyle"],
  storeBreakdown: [
    { country: "Oman", flag: "🇴🇲", count: 11 },
    { country: "KSA", flag: "🇸🇦", count: 12 },
    { country: "UAE", flag: "🇦🇪", count: 4 },
  ],
};

// The AI workforce — each "agent" maps to a Stackbirds-style role agent.
export type AgentId =
  | "feasibility"
  | "finance"
  | "cv"
  | "inventory"
  | "erp"
  | "crm"
  | "marketing"
  | "web"
  | "app"
  | "design"
  | "procurement"
  | "logistics"
  | "analytics";

export interface Agent {
  id: AgentId;
  name: string;
  role: string;
  blurb: string;
  // what a human used to spend vs the agent now
  humanTime: string;
  agentTime: string;
  // student-facing "what you'll learn"
  teaches: string;
  tools: string[];
  group: "Plan" | "Hire" | "Buy & Move" | "Sell" | "Build";
  icon: string; // lucide icon name
}

export const AGENTS: Agent[] = [
  {
    id: "feasibility",
    name: "Atlas",
    role: "Store Feasibility Agent",
    blurb: "Scores a new location and decides if a store should open.",
    humanTime: "2–3 weeks of analyst work",
    agentTime: "4 minutes",
    teaches: "How agents weigh footfall, rent, competition and demographics into one score.",
    tools: ["Maps data", "Census API", "Rent comps", "Scoring model"],
    group: "Plan",
    icon: "MapPin",
  },
  {
    id: "finance",
    name: "Ledger",
    role: "Financial Modeling Agent",
    blurb: "Builds a 3-year P&L and break-even for any new store.",
    humanTime: "1 week in spreadsheets",
    agentTime: "90 seconds",
    teaches: "How revenue, COGS, rent and staff combine into profit and payback.",
    tools: ["P&L model", "Sensitivity analysis", "Cash-flow"],
    group: "Plan",
    icon: "Calculator",
  },
  {
    id: "cv",
    name: "Scout",
    role: "CV Screening Agent",
    blurb: "Reads every CV, scores fit, and ranks a shortlist.",
    humanTime: "6 hours per 50 CVs",
    agentTime: "30 seconds",
    teaches: "How AI parses unstructured documents and scores against a rubric.",
    tools: ["Document parsing", "Skill matching", "Bias guardrails"],
    group: "Hire",
    icon: "Users",
  },
  {
    id: "inventory",
    name: "Restock",
    role: "Inventory & Purchase-Order Agent",
    blurb: "Spots low stock and writes purchase orders to suppliers.",
    humanTime: "Daily 2-hour manual check",
    agentTime: "Continuous, auto",
    teaches: "How reorder points and lead times trigger automatic ordering.",
    tools: ["Reorder logic", "Supplier catalog", "PO generation"],
    group: "Buy & Move",
    icon: "PackageCheck",
  },
  {
    id: "erp",
    name: "Quill",
    role: "ERP Data-Entry Agent",
    blurb: "Reads supplier invoices and types them into the ERP, error-free.",
    humanTime: "5 min per invoice",
    agentTime: "8 seconds",
    teaches: "How OCR + field mapping removes manual data entry.",
    tools: ["Invoice OCR", "Field mapping", "Validation"],
    group: "Buy & Move",
    icon: "FileSpreadsheet",
  },
  {
    id: "crm",
    name: "Echo",
    role: "WhatsApp CRM Agent",
    blurb: "Replies to customers on WhatsApp and logs every lead.",
    humanTime: "Slow, missed messages",
    agentTime: "Instant, 24/7",
    teaches: "How conversational AI captures and routes leads automatically.",
    tools: ["WhatsApp API", "Intent detection", "CRM sync"],
    group: "Sell",
    icon: "MessageCircle",
  },
  {
    id: "marketing",
    name: "Bloom",
    role: "Marketing & SEO Agent",
    blurb: "Turns one idea into posts on every channel, tuned for SEO/AEO/GEO.",
    humanTime: "Half a day per campaign",
    agentTime: "3 minutes",
    teaches: "How one input fans out to many platforms with search optimization.",
    tools: ["Content gen", "SEO/AEO/GEO", "Multi-channel publish"],
    group: "Sell",
    icon: "Megaphone",
  },
  {
    id: "web",
    name: "Forge",
    role: "Website Builder Agent (vibe-code)",
    blurb: "Describes a page in plain English; the agent builds and ships it.",
    humanTime: "2 weeks with an agency",
    agentTime: "Hours",
    teaches: "How natural-language 'vibe coding' produces real, deployed sites.",
    tools: ["Code generation", "Live preview", "One-click deploy"],
    group: "Build",
    icon: "Code2",
  },
  {
    id: "app",
    name: "Pulse",
    role: "App Development Agent",
    blurb: "Builds the loyalty app screen-by-screen from a brief.",
    humanTime: "3 months, dev team",
    agentTime: "Days",
    teaches: "How AI scaffolds mobile apps from feature briefs.",
    tools: ["UI scaffolding", "API wiring", "Test generation"],
    group: "Build",
    icon: "Smartphone",
  },
  {
    id: "design",
    name: "Muse",
    role: "Fashion Design Agent",
    blurb: "Generates new collection concepts from trend + sales signals.",
    humanTime: "Weeks of sampling",
    agentTime: "Minutes",
    teaches: "How generative AI proposes designs grounded in real demand.",
    tools: ["Trend analysis", "Image generation", "Tech-pack draft"],
    group: "Build",
    icon: "Palette",
  },
  {
    id: "procurement",
    name: "Trade",
    role: "Procurement Agent",
    blurb: "Compares suppliers and negotiates the best landed cost.",
    humanTime: "Days of emails",
    agentTime: "Minutes",
    teaches: "How agents score suppliers on price, lead time and reliability.",
    tools: ["Supplier scoring", "Quote compare", "Landed cost"],
    group: "Buy & Move",
    icon: "Handshake",
  },
  {
    id: "logistics",
    name: "Trace",
    role: "Logistics Tracking Agent",
    blurb: "Tracks every shipment in real time and flags delays early.",
    humanTime: "Manual carrier checks",
    agentTime: "Live tracking",
    teaches: "How real-time tracking and ETAs prevent stockouts.",
    tools: ["Carrier APIs", "ETA prediction", "Exception alerts"],
    group: "Buy & Move",
    icon: "Truck",
  },
  {
    id: "analytics",
    name: "Prism",
    role: "Sales Analytics Agent",
    blurb: "Reads the size × colour matrix to fix buying patterns.",
    humanTime: "Monthly report",
    agentTime: "Real-time",
    teaches: "How a size/colour heatmap reveals what to buy more or less of.",
    tools: ["Sales matrix", "Sell-through", "Buy recommendations"],
    group: "Sell",
    icon: "LayoutGrid",
  },
];

export const GROUPS: { key: Agent["group"]; label: string; desc: string }[] = [
  { key: "Plan", label: "Plan", desc: "Decide where to open and if it pays" },
  { key: "Hire", label: "Hire", desc: "Find the right people fast" },
  { key: "Buy & Move", label: "Buy & Move", desc: "Order, record and track stock" },
  { key: "Sell", label: "Sell", desc: "Reach customers and read demand" },
  { key: "Build", label: "Build", desc: "Ship sites, apps and designs" },
];
