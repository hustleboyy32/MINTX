import { getProductBySlug, type Product } from "@/lib/products";
import { isSizeInStock } from "@/lib/product-sizes";

export type CartLine = {
  id: string;
  product: Product;
  size: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "mintx-cart-v2";

type StoredLine = {
  id: string;
  productSlug: string;
  size: string;
  quantity: number;
};

/** Guarda solo slugs para no duplicar catálogo en localStorage */
export function serializeCartLines(lines: CartLine[]): StoredLine[] {
  return lines.map((l) => ({
    id: l.id,
    productSlug: l.product.slug,
    size: l.size,
    quantity: l.quantity,
  }));
}

export function parseCartLines(raw: string): CartLine[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const lines: CartLine[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") continue;

    const slug =
      "productSlug" in item && typeof item.productSlug === "string"
        ? item.productSlug
        : "product" in item &&
            item.product &&
            typeof item.product === "object" &&
            "slug" in item.product &&
            typeof (item.product as { slug: string }).slug === "string"
          ? (item.product as { slug: string }).slug
          : null;

    const size = "size" in item && typeof item.size === "string" ? item.size : null;
    const quantity =
      "quantity" in item && typeof item.quantity === "number" ? item.quantity : 1;

    if (!slug || !size || quantity < 1) continue;

    const product = getProductBySlug(slug);
    if (!product || !isSizeInStock(product, size)) continue;

    const id = `${slug}::${size}`;
    const existing = lines.find((l) => l.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      lines.push({ id, product, size, quantity: Math.min(quantity, 99) });
    }
  }
  return lines;
}