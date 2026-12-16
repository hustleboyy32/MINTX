"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/products";
import { isSizeInStock } from "@/lib/product-sizes";
import {
  CART_STORAGE_KEY,
  serializeCartLines,
  type CartLine,
} from "@/lib/cart-storage";
import { loadStoredCartLines } from "@/lib/load-stored-cart";

export type { CartLine } from "@/lib/cart-storage";

type AddedToast = {
  title: string;
  size: string;
};

type CartContextValue = {
  lines: CartLine[];
  addItem: (product: Product, size: string, quantity?: number) => boolean;
  removeLine: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  total: number;
  count: number;
  isOpen: boolean;
  hydrated: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addedToast: AddedToast | null;
  dismissToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineId(productSlug: string, size: string) {
  return `${productSlug}::${size}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [addedToast, setAddedToast] = useState<AddedToast | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const stored = loadStoredCartLines();
      if (stored.length > 0) {
        setLines((current) => (current.length > 0 ? current : stored));
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(serializeCartLines(lines)),
    );
  }, [lines, hydrated]);

  useEffect(() => {
    if (!addedToast) return;
    const t = window.setTimeout(() => setAddedToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [addedToast]);

  const addItem = useCallback(
    (product: Product, size: string, quantity = 1): boolean => {
      if (!size || quantity < 1) return false;
      if (!isSizeInStock(product, size)) return false;

      const id = lineId(product.slug, size);
      const qty = Math.min(quantity, 99);

      setLines((prev) => {
        const existing = prev.find((l) => l.id === id);
        if (existing) {
          return prev.map((l) =>
            l.id === id
              ? { ...l, quantity: Math.min(l.quantity + qty, 99) }
              : l,
          );
        }
        return [...prev, { id, product, size, quantity: qty }];
      });
      setAddedToast({ title: product.name, size });
      setIsOpen(true);
      return true;
    },
    [],
  );

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity < 1) {
        removeLine(id);
        return;
      }
      setLines((prev) =>
        prev.map((l) =>
          l.id === id ? { ...l, quantity: Math.min(quantity, 99) } : l,
        ),
      );
    },
    [removeLine],
  );

  const clear = useCallback(() => setLines([]), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((open) => !open), []);
  const dismissToast = useCallback(() => setAddedToast(null), []);

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.priceUsd * l.quantity, 0),
    [lines],
  );

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      addItem,
      removeLine,
      updateQuantity,
      clear,
      total,
      count,
      isOpen,
      hydrated,
      openCart,
      closeCart,
      toggleCart,
      addedToast,
      dismissToast,
    }),
    [
      lines,
      addItem,
      removeLine,
      updateQuantity,
      clear,
      total,
      count,
      isOpen,
      hydrated,
      openCart,
      closeCart,
      toggleCart,
      addedToast,
      dismissToast,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}