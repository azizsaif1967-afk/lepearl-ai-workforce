// Simulated Shopify-style catalogue for Le Pearl Fashion.
// Imagery is AI-generated (see assets/products) — consistent with the brand.

import dress from "@/assets/products/dress.jpg";
import shirt from "@/assets/products/shirt.jpg";
import abaya from "@/assets/products/abaya.jpg";
import infant from "@/assets/products/infant.jpg";
import bag from "@/assets/products/bag.jpg";
import footwear from "@/assets/products/footwear.jpg";
import heroImg from "@/assets/products/hero.jpg";

export const HERO = heroImg;

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: "Ladies" | "Mens" | "Girls" | "Boys" | "Infants" | "Footwear" | "Accessories";
  price: number; // AED
  compareAt?: number;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  status: "Active" | "Low stock" | "Draft";
  bestseller?: boolean;
}

export const CURRENCY = "AED";

export const PRODUCTS: Product[] = [
  { id: "lp-ab-01", title: "Aubergine Embroidered Abaya", brand: "Bentati", category: "Ladies", price: 449, compareAt: 599, image: abaya, rating: 4.9, reviews: 214, stock: 38, status: "Active", bestseller: true },
  { id: "lp-dr-01", title: "Daisy Tiered Girls Dress", brand: "Coccodrillo", category: "Girls", price: 129, compareAt: 169, image: dress, rating: 4.8, reviews: 167, stock: 9, status: "Low stock", bestseller: true },
  { id: "lp-sh-01", title: "Sage Linen Camp Shirt", brand: "Charlie Choe", category: "Mens", price: 179, image: shirt, rating: 4.7, reviews: 98, stock: 64, status: "Active" },
  { id: "lp-in-01", title: "Little Buds Infant Set", brand: "Dirkje", category: "Infants", price: 89, compareAt: 119, image: infant, rating: 4.9, reviews: 142, stock: 51, status: "Active", bestseller: true },
  { id: "lp-bg-01", title: "Pearl Cream Top-Handle Bag", brand: "Le Pearl", category: "Accessories", price: 299, image: bag, rating: 4.6, reviews: 73, stock: 22, status: "Active" },
  { id: "lp-ft-01", title: "Nude Strappy Flat Sandals", brand: "Le Pearl", category: "Footwear", price: 159, compareAt: 199, image: footwear, rating: 4.5, reviews: 61, stock: 7, status: "Low stock" },
];

// Admin KPI tiles (simulated Shopify analytics)
export const SHOP_KPIS = [
  { label: "Today's sales", value: 18420, prefix: "AED ", delta: "+12.4%", up: true },
  { label: "Orders", value: 143, delta: "+8 vs yesterday", up: true },
  { label: "Conversion rate", value: 3.8, suffix: "%", delta: "+0.4 pts", up: true },
  { label: "Avg. order value", value: 287, prefix: "AED ", delta: "-2.1%", up: false },
];

// 7-day revenue spark (AED, thousands)
export const REVENUE_7D = [12.1, 14.8, 11.2, 16.4, 19.0, 17.3, 18.4];

export const RECENT_ORDERS = [
  { id: "#LP-10482", customer: "Aisha M.", city: "Muscat", total: 578, items: 2, status: "Fulfilled" },
  { id: "#LP-10481", customer: "Khalid R.", city: "Riyadh", total: 179, items: 1, status: "Packing" },
  { id: "#LP-10480", customer: "Mariam S.", city: "Sharjah", total: 418, items: 3, status: "Fulfilled" },
  { id: "#LP-10479", customer: "Noor A.", city: "Sohar", total: 89, items: 1, status: "Paid" },
  { id: "#LP-10478", customer: "Yousef T.", city: "Jeddah", total: 738, items: 4, status: "Fulfilled" },
];
