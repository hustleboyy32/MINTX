"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { productTypeLabel } from "@/lib/products";
import {
  firstAvailableSize,
  hasAnySizeInStock,
  isSizeInStock,
  sizesForDisplay,
} from "@/lib/product-sizes";
import { useCart } from "@/context/cart-context";
import { ProductPrice } from "@/components/product-price";
import { buildProductMessage, whatsAppUrl } from "@/lib/whatsapp";

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem } = useCart();
  const displaySizes = sizesForDisplay(product);
  const [size, setSize] = useState(() => firstAvailableSize(product));
  const [error, setError] = useState("");

  const sizeInStock = size ? isSizeInStock(product, size) : false;
  const canBuy = hasAnySizeInStock(product) && sizeInStock;

  function handleAdd() {
    if (!size) {
      setError("Elegí un talle");
      return;
    }
    if (!isSizeInStock(product, size)) {
      setError("Ese talle no tiene stock");
      return;
    }
    setError("");
    if (!addItem(product, size, 1)) {
      setError("No se pudo agregar. Revisá el talle.");
    }
  }

  const waSingle = canBuy
    ? whatsAppUrl(
        buildProductMessage(product.brand, product.name, size, product.priceUsd),
      )
    : undefined;

  return (
    <div className="space-y-6">
      <div>
        <ProductPrice priceUsd={product.priceUsd} size="lg" />
        <p className="text-sm text-mintx-text-muted mt-2">
          El aprox. en pesos es referencia (tipo de cambio redondeado). Precio
          final por WhatsApp.
        </p>
      </div>

      <label className="block">
        <span className="text-xs font-bold tracking-[0.14em] uppercase">
          Talle
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {displaySizes.map((s) => {
            const available = isSizeInStock(product, s);
            const selected = size === s;
            return (
              <button
                key={s}
                type="button"
                disabled={!available}
                onClick={() => {
                  if (!available) return;
                  setSize(s);
                  setError("");
                }}
                title={available ? `Talle ${s} EU` : `Talle ${s} sin stock`}
                className={`min-h-11 min-w-11 px-3 text-sm font-semibold border rounded-lg transition-colors ${
                  !available
                    ? "border-mintx-border-subtle/60 bg-mintx-canvas text-mintx-text-muted cursor-not-allowed line-through opacity-60"
                    : selected
                      ? "border-mintx-black bg-mintx-black text-mintx-white"
                      : "border-mintx-border-subtle bg-white hover:border-mintx-black"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
        {error ? (
          <p className="text-sm text-red-700 mt-2" role="alert">
            {error}
          </p>
        ) : null}
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={!canBuy}
          onClick={handleAdd}
          className="min-h-12 rounded-lg bg-mintx-accent text-mintx-black font-bold text-xs tracking-[0.14em] uppercase hover:bg-mintx-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Agregar al carrito
        </button>
        {waSingle ? (
          <a
            href={waSingle}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 flex items-center justify-center rounded-lg bg-mintx-black text-mintx-accent font-bold text-xs tracking-[0.14em] uppercase hover:bg-mintx-black-soft transition-colors"
          >
            Comprar por WhatsApp
          </a>
        ) : (
          <span className="min-h-12 flex items-center justify-center rounded-lg border border-mintx-border-subtle text-mintx-text-muted text-xs font-bold tracking-[0.14em] uppercase">
            Sin stock
          </span>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm border-t border-mintx-border-subtle pt-6">
        <dt className="text-mintx-text-muted">Tipo</dt>
        <dd className="font-semibold">{productTypeLabel(product.productType)}</dd>
        <dt className="text-mintx-text-muted">Color</dt>
        <dd className="font-semibold">{product.color}</dd>
        <dt className="text-mintx-text-muted">Envío</dt>
        <dd className="font-semibold">
          En el día (CABA/GBA) · todo el país
        </dd>
        <dt className="text-mintx-text-muted">Retiro</dt>
        <dd className="font-semibold">Showroom Puerto Madero</dd>
      </dl>
    </div>
  );
}