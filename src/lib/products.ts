import pTee from "@/assets/p-tee.jpg";
import pCrew from "@/assets/p-crew.jpg";
import pOver from "@/assets/p-overshirt.jpg";
import pJog from "@/assets/p-jogger.jpg";

export type Category = "Essentials" | "Outerwear" | "Performance";
export type Product = { id: string; name: string; color: string; price: number; img: string; category: Category; sizes: string[]; tag?: string; added: number; description?: string };

export const SIZES = ["XS", "S", "M", "L", "XL"];
export const CATEGORIES: Category[] = ["Essentials", "Outerwear", "Performance"];

export const products: Product[] = [
  { id: "tee-onyx", name: "Heavyweight Tee", color: "Onyx", price: 48, img: pTee, category: "Essentials", sizes: ["XS", "S", "M", "L", "XL"], tag: "Bestseller", added: 3 },
  { id: "crew-oat", name: "Loopback Crewneck", color: "Oatmeal", price: 110, img: pCrew, category: "Essentials", sizes: ["S", "M", "L"], tag: "New", added: 10 },
  { id: "overshirt-char", name: "Wool Overshirt", color: "Charcoal", price: 220, img: pOver, category: "Outerwear", sizes: ["M", "L", "XL"], added: 7 },
  { id: "jogger-onyx", name: "Tapered Jogger", color: "Onyx", price: 95, img: pJog, category: "Performance", sizes: ["XS", "S", "M", "L"], tag: "Bestseller", added: 5 },
  { id: "tee-bone", name: "Heavyweight Tee", color: "Bone", price: 48, img: pTee, category: "Essentials", sizes: ["S", "M", "L", "XL"], added: 8 },
  { id: "overshirt-camel", name: "Quilted Overshirt", color: "Camel", price: 245, img: pOver, category: "Outerwear", sizes: ["S", "M", "L"], tag: "New", added: 11 },
  { id: "jogger-stone", name: "Training Jogger", color: "Stone", price: 89, img: pJog, category: "Performance", sizes: ["M", "L", "XL"], added: 2 },
  { id: "crew-onyx", name: "Merino Crewneck", color: "Onyx", price: 165, img: pCrew, category: "Essentials", sizes: ["XS", "S", "M"], added: 6 },
];

export function filterProducts(list: Product[], opts: { category?: string | undefined; size?: string | undefined; sort?: string | undefined }) {
  let out = list.filter((p) => (!opts.category || p.category === opts.category) && (!opts.size || p.sizes.includes(opts.size)));
  if (opts.sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
  else if (opts.sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
  else if (opts.sort === "newest") out = [...out].sort((a, b) => b.added - a.added);
  return out;
}

const descriptions: Record<Category, string> = {
  Essentials: "Cut from dense, garment-dyed organic cotton that softens with every wash. A relaxed shoulder and clean finish make it the piece you reach for first.",
  Outerwear: "Woven from Italian wool with a soft brushed hand. Built as a layer for cold mornings, with a structured collar and tonal horn buttons.",
  Performance: "Engineered in a four-way stretch knit that moves with you, from training to travel. Quick-drying, breathable and quietly technical.",
};
export const COLOR_SWATCH: Record<string, string> = {
  Onyx: "oklch(0.18 0.004 60)", Bone: "oklch(0.93 0.015 85)", Oatmeal: "oklch(0.86 0.025 80)",
  Charcoal: "oklch(0.35 0.005 60)", Camel: "oklch(0.68 0.08 65)", Stone: "oklch(0.78 0.015 80)",
};
export const COLORS = Object.keys(COLOR_SWATCH);
export function getProduct(id: string) { return products.find((p) => p.id === id); }
export function productDescription(p: Product) { return p.description ?? descriptions[p.category]; }
export function productDetails(p: Product) {
  return p.category === "Outerwear"
    ? ["80% wool, 20% recycled polyamide", "Made in Biella, Italy", "Relaxed fit — size down for a closer cut", "Dry clean only"]
    : p.category === "Performance"
    ? ["88% recycled polyester, 12% elastane", "Made in Porto, Portugal", "Tapered fit with elastic cuff", "Machine wash cold"]
    : ["100% organic cotton, 280 gsm", "Made in Guimarães, Portugal", "Relaxed fit — true to size", "Machine wash cold, dry flat"];
}
export function relatedProducts(p: Product, n = 4) {
  return [...products.filter((x) => x.id !== p.id && x.category === p.category), ...products.filter((x) => x.category !== p.category)].slice(0, n);
}
