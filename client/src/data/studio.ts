// AI Studio: flat-lay → on-model transformations (real AI-generated pairs).
import flatDress from "@/assets/studio/flat-dress.jpg";
import modelDress from "@/assets/studio/model-dress.jpg";
import flatShirt from "@/assets/studio/flat-shirt.jpg";
import modelShirt from "@/assets/studio/model-shirt.jpg";
import flatAbaya from "@/assets/studio/flat-abaya.jpg";
import modelAbaya from "@/assets/studio/model-abaya.jpg";

export interface LookPair {
  id: string;
  title: string;
  flat: string;
  model: string;
  prompt: string;
}

export const LOOKS: LookPair[] = [
  {
    id: "dress",
    title: "Daisy Tiered Girls Dress",
    flat: flatDress,
    model: modelDress,
    prompt: "girl model, bright studio, natural pose",
  },
  {
    id: "shirt",
    title: "Sage Linen Camp Shirt",
    flat: flatShirt,
    model: modelShirt,
    prompt: "male model, smart-casual, relaxed stance",
  },
  {
    id: "abaya",
    title: "Aubergine Embroidered Abaya",
    flat: flatAbaya,
    model: modelAbaya,
    prompt: "elegant model, modest styling, soft daylight",
  },
];

// The fake-but-realistic "pipeline" steps shown while generating.
export const STUDIO_STEPS = [
  { label: "Reading the flat product photo", detail: "fabric, colour, pattern, silhouette" },
  { label: "Choosing a brand-matched model", detail: "age, pose, lighting" },
  { label: "Rendering the garment on the model", detail: "draping + shadows" },
  { label: "Cleaning background to studio standard", detail: "pearl-cream, even light" },
];
