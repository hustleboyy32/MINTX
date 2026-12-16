"use client";

import Link from "next/link";
import { ProductImage } from "@/components/product-image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import {
  hasAnySizeInStock,
  isSizeInStock,
  isStockSneaker,
  sizesForDisplay,
} from "@/lib/product-sizes";
import { ProductPrice } from "@/components/product-price";
import { useCart } from "@/context/cart-context";
import { CartPlusIcon } from "@/components/icons/cart-plus-icon";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [pickSize, setPickSize] = useState(false);
  const displaySizes = sizesForDisplay(product);
  const canShop = hasAnySizeInStock(product);
  const inStockSizes = displaySizes.filter((s) => isSizeInStock(product, s));
  const sizePrompt = isStockSneaker(product) ? "Elegí talle EU" : "Elegí talle";

  function handleAdd(size: string) {
    if (!isSizeInStock(product, size)) return;
    if (addItem(product, size, 1)) setPickSize(false);
  }

  function onQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (inStockSizes.length === 1) {
      handleAdd(inStockSizes[0]!);
      return;
    }
    setPickSize(true);
  }

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-mintx-border-subtle bg-mintx-surface-elevated shadow-sm">
      <div className="relative isolate aspect-square overflow-hidden rounded-t-xl bg-mintx-canvas-muted">
        <Link
          href={`/product/${product.slug}`}
          className="relative z-[1] block h-full w-full"
          aria-label={`Ver ${product.brand} ${product.name}`}
        >
          <ProductImage
            src={product.image}
            alt=""
            className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {!canShop ? (
          <span className="pointer-events-none absolute left-2 top-2 z-[2] rounded-md bg-mintx-black px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-mintx-white">
            Sold out
          </span>
        ) : (
          <span className="pointer-events-none absolute left-2 top-2 z-[2] rounded-md bg-mintx-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-mintx-black">
            New In
          </span>
        )}

        {canShop && !pickSize ? (
          <button
            type="button"
            onClick={onQuickAdd}
            aria-label="Agregar al carrito"
            className="absolute bottom-3 right-3 z-[15] flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-mintx-border-subtle/80 bg-mintx-white text-mintx-black shadow-md transition-colors hover:border-mintx-accent hover:bg-mintx-accent"
          >
            <CartPlusIcon />
          </button>
        ) : null}

        {canShop && pickSize ? (
          <div
            className="absolute inset-x-2 bottom-2 top-auto z-[20] max-h-[72%] overflow-y-auto rounded-lg border border-mintx-border-subtle bg-mintx-white p-2.5 shadow-xl"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-mintx-text-muted">
              {sizePrompt}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {displaySizes.map((s) => {
                const available = isSizeInStock(product, s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={!available}
                    onClick={() => handleAdd(s)}
                    className={`min-h-9 min-w-9 touch-manipulation rounded-md border px-2 text-xs font-semibold transition-colors ${
                      available
                        ? "border-mintx-border-subtle bg-white hover:border-mintx-black hover:bg-mintx-black hover:text-mintx-white"
                        : "cursor-not-allowed border-mintx-border-subtle/60 bg-mintx-canvas text-mintx-text-muted line-through opacity-60"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setPickSize(false)}
              className="mt-2 w-full text-[10px] text-mintx-text-muted underline"
            >
              Cancelar
            </button>
          </div>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1 border-t border-mintx-border-subtle p-4">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-mintx-text-muted">
          {product.brand}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 text-sm font-medium leading-snug text-mintx-black hover:underline"
        >
          {product.name}
        </Link>
        <ProductPrice
          priceUsd={product.priceUsd}
          size="sm"
          className="mt-auto pt-2"
        />
      </div>
    </article>
  );
}