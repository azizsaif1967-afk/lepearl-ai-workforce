// One-click multi-channel publish — simulated channel definitions.

export interface Channel {
  id: string;
  name: string;
  icon: string; // react-icons/si name OR lucide fallback
  brand: string; // hex accent
  format: string;
  audience: string;
}

export const CHANNELS: Channel[] = [
  { id: "instagram", name: "Instagram", icon: "SiInstagram", brand: "#E4405F", format: "Square post + Story", audience: "42.1k" },
  { id: "tiktok", name: "TikTok", icon: "SiTiktok", brand: "#000000", format: "9:16 video", audience: "18.7k" },
  { id: "facebook", name: "Facebook", icon: "SiFacebook", brand: "#1877F2", format: "Link post", audience: "31.5k" },
  { id: "x", name: "X", icon: "SiX", brand: "#000000", format: "Thread", audience: "9.3k" },
  { id: "snapchat", name: "Snapchat", icon: "SiSnapchat", brand: "#FFFC00", format: "Vertical ad", audience: "12.0k" },
  { id: "pinterest", name: "Pinterest", icon: "SiPinterest", brand: "#BD081C", format: "Pin", audience: "6.4k" },
];

export interface Caption {
  channel: string;
  text: string;
}

// AI-tailored caption per channel for the sample campaign.
export const SAMPLE_CAPTIONS: Caption[] = [
  { channel: "instagram", text: "New in: the Daisy Tiered Dress 🌼 Twirl-tested, mum-approved. Shop the look in-store & online. #LePearlFashion #KidsFashionGCC" },
  { channel: "tiktok", text: "POV: she picks the dress with the most twirl 🌸 New Daisy Tiered Dress just dropped at Le Pearl. #fyp #kidsootd #gcc" },
  { channel: "facebook", text: "Our new Daisy Tiered Girls Dress has landed — soft cotton, flutter sleeves, and a tie waist. Available across all 27 Le Pearl stores and online. Shop now →" },
  { channel: "x", text: "New arrival 🌼 The Daisy Tiered Girls Dress — now in all 27 Le Pearl stores + online. Quality you'd expect, prices you won't." },
  { channel: "snapchat", text: "Just in 👗 Daisy Tiered Dress. Swipe up to shop Le Pearl." },
  { channel: "pinterest", text: "Daisy Tiered Girls Dress | Le Pearl Fashion — flutter sleeves, floral print, everyday elegance for ages 2–14." },
];

export const PUBLISH_STEPS = [
  { label: "Generating per-channel captions", detail: "tone + hashtags tuned to each platform" },
  { label: "Resizing the visual for each format", detail: "1:1, 9:16, link card" },
  { label: "Scheduling at peak audience time", detail: "GST evening window" },
  { label: "Publishing to all channels", detail: "via marketing API" },
];
