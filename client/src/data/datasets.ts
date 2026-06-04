// Realistic sample data used by the simulated agent demos.

// ---------- CV SCREENING ----------
export interface Candidate {
  id: number;
  name: string;
  role: string;
  years: number;
  retailExp: boolean;
  languages: string[];
  skills: string[];
  arabic: boolean;
  note: string;
}

export const CANDIDATES: Candidate[] = [
  { id: 1, name: "Aisha Al-Balushi", role: "Store Manager", years: 7, retailExp: true, languages: ["Arabic", "English"], skills: ["Visual merchandising", "Team leadership", "POS"], arabic: true, note: "Managed 12-person team at a mall fashion store in Muscat." },
  { id: 2, name: "Rahul Menon", role: "Store Manager", years: 4, retailExp: true, languages: ["English", "Hindi"], skills: ["Inventory", "Customer service"], arabic: false, note: "Assistant manager, kids-wear chain in Dubai." },
  { id: 3, name: "Fatima Khan", role: "Sales Associate", years: 2, retailExp: true, languages: ["Arabic", "English", "Urdu"], skills: ["Upselling", "POS", "Styling"], arabic: true, note: "Strong customer reviews, no management yet." },
  { id: 4, name: "James Okoro", role: "Store Manager", years: 9, retailExp: false, languages: ["English"], skills: ["Operations", "Logistics"], arabic: false, note: "Warehouse ops background, no front-of-store retail." },
  { id: 5, name: "Sana Tariq", role: "Sales Associate", years: 1, retailExp: true, languages: ["English", "Urdu"], skills: ["POS", "Social media"], arabic: false, note: "Entry-level, eager, strong on social content." },
  { id: 6, name: "Mariam Saeed", role: "Store Manager", years: 6, retailExp: true, languages: ["Arabic", "English"], skills: ["Visual merchandising", "P&L", "Hiring"], arabic: true, note: "Ran a 2-store cluster, owns P&L." },
  { id: 7, name: "Deepak R.", role: "Sales Associate", years: 3, retailExp: true, languages: ["English", "Hindi", "Tamil"], skills: ["Footwear fitting", "POS"], arabic: false, note: "Footwear specialist." },
  { id: 8, name: "Layla Hassan", role: "Store Manager", years: 5, retailExp: true, languages: ["Arabic", "English", "French"], skills: ["Merchandising", "CRM", "Team leadership"], arabic: true, note: "Opened two new stores in KSA." },
];

// ---------- INVENTORY / PURCHASE ORDER ----------
export interface StockItem {
  sku: string;
  product: string;
  brand: string;
  store: string;
  onHand: number;
  reorderPoint: number;
  weeklySales: number;
  supplier: string;
  cost: number; // AED per unit
  leadDays: number;
}

export const STOCK: StockItem[] = [
  { sku: "MIN-BOY-TS-04", product: "Boys Graphic Tee (4y)", brand: "Minoti", store: "Sohar - Safeer", onHand: 6, reorderPoint: 20, weeklySales: 14, supplier: "Minoti UK", cost: 22, leadDays: 21 },
  { sku: "DRK-NB-SET-00", product: "Newborn 3pc Set", brand: "Dirkje", store: "Muscat Grand", onHand: 4, reorderPoint: 15, weeklySales: 9, supplier: "Dirkje NL", cost: 38, leadDays: 18 },
  { sku: "COC-GRL-DR-06", product: "Girls Floral Dress (6y)", brand: "Coccodrillo", store: "Ajman Blvd", onHand: 28, reorderPoint: 18, weeklySales: 7, supplier: "Coccodrillo PL", cost: 31, leadDays: 24 },
  { sku: "YOY-LS-MUG-01", product: "Ceramic Mug", brand: "Yoyoso", store: "Sahara Centre", onHand: 12, reorderPoint: 25, weeklySales: 20, supplier: "Yoyoso CN", cost: 9, leadDays: 30 },
  { sku: "BEN-ACC-BAG-02", product: "Paris Tote Bag", brand: "Bentati", store: "Al Araimi", onHand: 3, reorderPoint: 12, weeklySales: 6, supplier: "Bentati FR", cost: 45, leadDays: 16 },
  { sku: "CHL-PJ-SET-08", product: "Kids Pajama Set (8y)", brand: "Charlie Choe", store: "Nizwa", onHand: 22, reorderPoint: 16, weeklySales: 5, supplier: "Charlie Choe NL", cost: 27, leadDays: 20 },
  { sku: "KOK-BOY-JN-10", product: "Boys Jeans (10y)", brand: "Koko Noko", store: "Sohar - Safeer", onHand: 5, reorderPoint: 18, weeklySales: 11, supplier: "Koko Noko NL", cost: 34, leadDays: 22 },
];

// ---------- ERP / INVOICE ----------
export const SAMPLE_INVOICE = {
  raw: `INVOICE
Minoti Childrenswear Ltd.
Unit 4, Trafford Park, Manchester, UK
Invoice No: MIN-2026-04417
Date: 28-05-2026
Bill To: Gulf Crystal International LLC (Le Pearl)
PO Ref: PO-LP-10231

Item                          Qty    Unit (GBP)   Line
Boys Graphic Tee 4y           120    4.60         552.00
Boys Graphic Tee 6y            90    4.60         414.00
Girls Legging 4y              150    3.20         480.00
-------------------------------------------------------
Subtotal                                         1446.00
VAT (0% export)                                     0.00
Total GBP                                        1446.00
Payment terms: 30 days`,
  parsed: {
    vendor: "Minoti Childrenswear Ltd.",
    invoiceNo: "MIN-2026-04417",
    date: "2026-05-28",
    poRef: "PO-LP-10231",
    currency: "GBP",
    subtotal: 1446.0,
    vat: 0.0,
    total: 1446.0,
    terms: "30 days",
    lines: [
      { item: "Boys Graphic Tee 4y", qty: 120, unit: 4.6, line: 552.0 },
      { item: "Boys Graphic Tee 6y", qty: 90, unit: 4.6, line: 414.0 },
      { item: "Girls Legging 4y", qty: 150, unit: 3.2, line: 480.0 },
    ],
  },
};

// ---------- STORE FEASIBILITY ----------
export interface LocationOption {
  id: string;
  name: string;
  country: string;
  footfall: number; // monthly thousands
  rentAED: number; // monthly
  competitors: number;
  familyIndex: number; // 0-100 family-demographic fit
  size: number; // sqm
}

export const LOCATIONS: LocationOption[] = [
  { id: "salalah", name: "Salalah Gardens Mall", country: "Oman", footfall: 320, rentAED: 42000, competitors: 2, familyIndex: 84, size: 180 },
  { id: "riyadh", name: "Riyadh Park", country: "KSA", footfall: 610, rentAED: 95000, competitors: 5, familyIndex: 78, size: 220 },
  { id: "dubai", name: "Dubai Festival City", country: "UAE", footfall: 540, rentAED: 120000, competitors: 7, familyIndex: 71, size: 200 },
  { id: "barka", name: "Barka New Souq", country: "Oman", footfall: 150, rentAED: 18000, competitors: 1, familyIndex: 88, size: 140 },
];

// ---------- SIZE × COLOUR SALES MATRIX ----------
// sell-through % for one product line: Girls Floral Dress
export const SIZES = ["2y", "4y", "6y", "8y", "10y", "12y"];
export const COLOURS = ["Pink", "Blue", "Yellow", "Green", "Red"];
// rows = colours, cols = sizes ; value = units sold last 4 weeks
export const SALES_MATRIX: number[][] = [
  [42, 88, 95, 74, 38, 12], // Pink
  [20, 51, 63, 70, 55, 28], // Blue
  [8, 22, 30, 18, 9, 4], // Yellow
  [12, 28, 41, 33, 16, 6], // Green
  [30, 64, 71, 49, 22, 9], // Red
];
// stock on hand same shape — to compute sell-through
export const STOCK_MATRIX: number[][] = [
  [10, 14, 12, 30, 60, 55], // Pink (oversupplied big sizes)
  [25, 40, 38, 30, 28, 30],
  [40, 50, 45, 35, 30, 25], // Yellow (oversupplied, slow seller)
  [30, 35, 30, 28, 25, 22],
  [18, 22, 20, 26, 35, 40],
];

// ---------- WHATSAPP CRM ----------
export const WHATSAPP_SCRIPT = [
  { from: "customer", text: "Hi, do you have the Minoti boys tee in 6 years?" },
  { from: "agent", text: "Hello! 👋 Yes — the Minoti Boys Graphic Tee (6y) is in stock at Sohar Safeer and Muscat Grand. Would you like me to reserve one?", tag: "Intent: product availability" },
  { from: "customer", text: "Yes please, Muscat. And do you deliver?" },
  { from: "agent", text: "Reserved at Muscat Grand ✅. We deliver across the GCC in 2–4 days for 15 AED. Shall I create the order?", tag: "Lead captured → CRM" },
  { from: "customer", text: "Great, my name is Huda, number 9018xxxx" },
  { from: "agent", text: "Thank you Huda! Order LP-44219 created. You'll get a tracking link shortly. 🛍️", tag: "Contact + order logged" },
];

// ---------- MARKETING MULTI-CHANNEL ----------
export const MARKETING_CHANNELS = [
  { name: "Instagram", icon: "Instagram", out: "Reel + carousel, 4 hashtags" },
  { name: "TikTok", icon: "Music", out: "9s vertical video, trending audio" },
  { name: "Facebook", icon: "Facebook", out: "Link post + catalog tag" },
  { name: "Google Business", icon: "Search", out: "Offer post, GEO-tagged" },
  { name: "Website Blog", icon: "Globe", out: "SEO article, schema markup" },
  { name: "WhatsApp", icon: "MessageCircle", out: "Broadcast to opted-in list" },
];

// ---------- LOGISTICS ----------
export interface Shipment {
  id: string;
  from: string;
  to: string;
  carrier: string;
  progress: number; // 0-100
  eta: string;
  status: "On time" | "Delayed" | "Customs" | "Delivered";
}
export const SHIPMENTS: Shipment[] = [
  { id: "SHP-7781", from: "Manchester, UK", to: "Sohar DC", carrier: "DHL Air", progress: 72, eta: "2 days", status: "On time" },
  { id: "SHP-7782", from: "Shenzhen, CN", to: "Jebel Ali", carrier: "Maersk Sea", progress: 41, eta: "11 days", status: "Customs" },
  { id: "SHP-7783", from: "Surat, IN", to: "Dammam DC", carrier: "Emirates SkyCargo", progress: 88, eta: "1 day", status: "Delayed" },
  { id: "SHP-7784", from: "Bangkok, TH", to: "Muscat DC", carrier: "Aramex", progress: 100, eta: "—", status: "Delivered" },
];

// ---------- FASHION DESIGN ----------
export const DESIGN_TRENDS = [
  { signal: "Pink dresses sizes 4–6y", strength: 92, action: "Design more" },
  { signal: "Boho-Bollywood fusion (ladies)", strength: 78, action: "Expand line" },
  { signal: "Yellow kidswear", strength: 24, action: "Reduce" },
  { signal: "Modest yoga wear", strength: 66, action: "Test capsule" },
];

// ---------- APP DEV ----------
export const APP_SCREENS = [
  { name: "Loyalty Home", status: "done" },
  { name: "Points & Rewards", status: "done" },
  { name: "Store Locator", status: "done" },
  { name: "Scan Receipt", status: "building" },
  { name: "Push Offers", status: "queued" },
];

// ---------- WEBSITE BUILDER ----------
export const WEB_STEPS = [
  "Parse the brief: 'Eid landing page, kids collection, 3 CTAs'",
  "Generate layout: hero, collection grid, offer band, footer",
  "Write semantic HTML + responsive CSS",
  "Add SEO meta, Open Graph, JSON-LD schema",
  "Preview on desktop + mobile",
  "Deploy to le-pearl.com/eid — live in minutes",
];
