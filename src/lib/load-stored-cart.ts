import {
  CART_STORAGE_KEY,
  parseCartLines,
  type CartLine,
} from "@/lib/cart-storage";

export function loadStoredCartLines(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw =
      localStorage.getItem(CART_STORAGE_KEY) ??
      localStorage.getItem("mintx-cart-v1");
    if (!raw) return [];
    const lines = parseCartLines(raw);
    localStorage.removeItem("mintx-cart-v1");
    return lines;
  } catch {
    return [];
  }
}