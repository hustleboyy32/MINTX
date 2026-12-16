import amiriCatalog from "../../data/hype-amiri-products.json";
import sneakersStock from "../../data/sneakers-stock-products.json";
import {
  isSizeInStock,
  sizesForDisplay,
  SNEAKER_STOCK_EUR_SIZES,
} from "@/lib/product-sizes";

export type ShopCategory = "new-in" | "shoes" | "clothing" | "accessories";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: ShopCategory | "clothing" | "shoes" | "accessories";
  productType: string;
  priceUsd: number;
  image: string;
  sizes: string[];
  /** Por talle (zapatillas stock Drive). Si falta, todos los `sizes` con stock. */
  sizeAvailability?: Record<string, boolean>;
  inStock: boolean;
  color: string;
  featured?: boolean;
};

export const products = [
  ...(amiriCatalog as Product[]),
  ...(sneakersStock as Product[]),
];

export const shopCategories: { id: ShopCategory; label: string }[] = [
  { id: "new-in", label: "New In" },
  { id: "shoes", label: "Shoes" },
  { id: "clothing", label: "Clothing" },
  { id: "accessories", label: "Accessories" },
];

/** Subtipos dentro de Clothing (desde catálogo Amiri / THC) */
export const clothingTypes = [
  ...new Set(
    products
      .filter((p) => p.category === "clothing")
      .map((p) => p.productType)
      .filter(Boolean),
  ),
].sort();

export const brands = [...new Set(products.map((p) => p.brand))].sort();

const LETTER_SIZE_ORDER = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "OS",
  "NEW",
] as const;

function compareBrowseSizes(a: string, b: string): number {
  const ai = LETTER_SIZE_ORDER.indexOf(a as (typeof LETTER_SIZE_ORDER)[number]);
  const bi = LETTER_SIZE_ORDER.indexOf(b as (typeof LETTER_SIZE_ORDER)[number]);
  if (ai !== -1 && bi !== -1) return ai - bi;
  if (ai !== -1) return -1;
  if (bi !== -1) return 1;
  const an = Number(a);
  const bn = Number(b);
  if (!Number.isNaN(an) && !Number.isNaN(bn)) return an - bn;
  return a.localeCompare(b, "es");
}

/** Talles para filtro del catálogo (con stock en al menos un producto de la sección). */
export function browseFilterSizes(
  category?: ShopCategory | null,
): string[] {
  if (category === "shoes") {
    return [...SNEAKER_STOCK_EUR_SIZES];
  }

  let pool = products;
  if (category === "new-in") {
    pool = products.filter((p) => p.featured);
  } else if (category === "clothing" || category === "accessories") {
    pool = products.filter((p) => p.category === category);
  } else if (category) {
    pool = products.filter((p) => p.category === category);
  } else {
    pool = products.filter((p) => p.category !== "shoes");
  }

  const sizes = new Set<string>();
  for (const p of pool) {
    for (const s of sizesForDisplay(p)) {
      if (isSizeInStock(p, s)) sizes.add(s);
    }
  }
  return [...sizes].sort(compareBrowseSizes);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Tipos para mezclar categorías en el home (streetwear variado) */
const HOME_HIGHLIGHT_TYPES = [
  "Sneakers",
  "Men - Buzos",
  "Men - Remeras",
  "Men - Pantalones",
  "Men - Camperas",
  "Men - Shorts",
  "Bolsos",
  "Hats",
  "Slides",
  "Men - Sweaters",
] as const;

function highlightScore(p: Product): number {
  let score = 0;
  if (p.featured) score += 1_000;
  if (p.inStock) score += 100;
  score += p.priceUsd;
  return score;
}

function pickBestForType(
  productType: string,
  usedSlugs: Set<string>,
): Product | undefined {
  return products
    .filter(
      (p) =>
        p.inStock &&
        p.productType === productType &&
        !usedSlugs.has(p.slug),
    )
    .sort((a, b) => highlightScore(b) - highlightScore(a))[0];
}

/** Destacados del home: mezcla sneakers, hoodies, remeras, accesorios, etc. */
export function getHomeHighlights(limit = 8): Product[] {
  const used = new Set<string>();
  const result: Product[] = [];

  for (const type of HOME_HIGHLIGHT_TYPES) {
    if (result.length >= limit) break;
    const pick = pickBestForType(type, used);
    if (pick) {
      result.push(pick);
      used.add(pick.slug);
    }
  }

  if (result.length < limit) {
    const rest = products
      .filter((p) => p.inStock && !used.has(p.slug))
      .sort((a, b) => highlightScore(b) - highlightScore(a));
    for (const p of rest) {
      if (result.length >= limit) break;
      result.push(p);
      used.add(p.slug);
    }
  }

  return result;
}

export function getProducts(filters?: {
  category?: ShopCategory;
  productType?: string;
  brand?: string;
  q?: string;
  size?: string;
}): Product[] {
  let list = [...products];

  if (filters?.category === "new-in") {
    list = list.filter((p) => p.featured);
  } else if (filters?.category) {
    list = list.filter((p) => p.category === filters.category);
  }

  if (filters?.productType) {
    list = list.filter((p) => p.productType === filters.productType);
  }

  if (filters?.brand) {
    list = list.filter(
      (p) => p.brand.toUpperCase() === filters.brand!.toUpperCase(),
    );
  }

  if (filters?.q) {
    const q = filters.q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.productType.toLowerCase().includes(q),
    );
  }

  if (filters?.size) {
    const size = filters.size;
    list = list.filter((p) => isSizeInStock(p, size));
  }

  return list;
}

export function productTypeLabel(productType: string): string {
  const map: Record<string, string> = {
    "Men - Remeras": "T-Shirts",
    "Men - Pantalones": "Pants",
    "Men - Buzos": "Hoodies",
    "Men - Shorts": "Shorts",
    "Men - Camperas": "Jackets",
    "Men - Camisas": "Shirts",
    "Men - Sweaters": "Sweaters",
    Sneakers: "Sneakers",
    Slides: "Slides",
    Hats: "Hats",
    Accesories: "Accessories",
    Bolsos: "Bags",
  };
  return map[productType] ?? productType;
}