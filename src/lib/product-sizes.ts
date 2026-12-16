import type { Product } from "@/lib/products";

export const SNEAKER_STOCK_EUR_SIZES = [
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
] as const;

export function isStockSneaker(product: Product) {
  return product.slug.startsWith("stock-") && product.category === "shoes";
}

/** Talles visibles en la UI */
export function sizesForDisplay(product: Product): string[] {
  if (isStockSneaker(product)) return [...SNEAKER_STOCK_EUR_SIZES];
  return product.sizes;
}

export function isSizeInStock(product: Product, size: string): boolean {
  if (product.sizeAvailability) {
    return product.sizeAvailability[size] === true;
  }
  if (!product.inStock) return false;
  return product.sizes.includes(size);
}

export function firstAvailableSize(product: Product): string {
  return sizesForDisplay(product).find((s) => isSizeInStock(product, s)) ?? "";
}

export function hasAnySizeInStock(product: Product): boolean {
  return sizesForDisplay(product).some((s) => isSizeInStock(product, s));
}
