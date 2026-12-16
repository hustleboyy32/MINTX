"use client";

import Link from "next/link";
import { ProductImage } from "@/components/product-image";
import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { useCart, type CartLine } from "@/context/cart-context";
import { ProductPrice } from "@/components/product-price";
import { formatUsd } from "@/lib/currency";
import { buildCartMessage, whatsAppUrl } from "@/lib/whatsapp";

function CartLineRow({
  line,
  onRemove,
  onQty,
  onNavigate,
}: {
  line: CartLine;
  onRemove: (id: string) => void;
  onQty: (id: string, q: number) => void;
  onNavigate: () => void;
}) {
  return (
    <div className="flex gap-3 rounded-lg border border-mintx-border-subtle p-3">
      <Link
        href={`/product/${line.product.slug}`}
        onClick={onNavigate}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-mintx-canvas"
      >
        <ProductImage
          src={line.product.image}
          alt=""
          className="object-contain p-2"
          sizes="80px"
        />
      </Link>
      <div className="min-w-0 flex-1 text-sm">
        <p className="text-[10px] font-bold uppercase tracking-wider text-mintx-text-muted">
          {line.product.brand}
        </p>
        <Link
          href={`/product/${line.product.slug}`}
          onClick={onNavigate}
          className="block truncate font-medium hover:underline"
        >
          {line.product.name}
        </Link>
        <p className="text-xs text-mintx-text-muted">
          Talle {line.size} · Cant. {line.quantity}
        </p>
        <ProductPrice
          priceUsd={line.product.priceUsd * line.quantity}
          size="sm"
          className="mt-1"
        />
        {line.quantity > 1 ? (
          <p className="text-[11px] text-mintx-text-muted">
            {line.quantity} × {formatUsd(line.product.priceUsd)} c/u
          </p>
        ) : null}
        <div className="mt-2 flex items-center gap-2">
          <label className="sr-only" htmlFor={`qty-${line.id}`}>
            Cantidad
          </label>
          <select
            id={`qty-${line.id}`}
            value={line.quantity}
            onChange={(e) => onQty(line.id, Number(e.target.value))}
            className="rounded-md border border-mintx-border-subtle bg-white px-2 py-1 text-xs"
          >
            {Array.from({ length: 99 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onRemove(line.id)}
            className="text-xs text-mintx-text-muted underline hover:text-mintx-black"
          >
            Quitar
          </button>
        </div>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const {
    lines,
    isOpen,
    closeCart,
    removeLine,
    updateQuantity,
    total,
    clear,
  } = useCart();
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  if (!isOpen || typeof document === "undefined") return null;

  const checkoutUrl =
    lines.length > 0
      ? whatsAppUrl(buildCartMessage(lines, total))
      : undefined;

  return createPortal(
    <div className="fixed inset-0 z-[400] flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-mintx-black/50"
        aria-label="Cerrar carrito"
        onClick={closeCart}
      />
      <aside
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className="relative flex h-full w-full max-w-md flex-col border-l border-mintx-border bg-mintx-surface-elevated shadow-2xl animate-[slideInCart_0.22s_ease-out]"
      >
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-mintx-border-subtle bg-mintx-black px-5 text-mintx-white">
          <h2 className="text-xs font-bold tracking-[0.16em] uppercase">
            Tu carrito
            {lines.length > 0 ? (
              <span className="ml-2 font-normal text-mintx-white/70">
                ({lines.reduce((n, l) => n + l.quantity, 0)})
              </span>
            ) : null}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="min-h-11 min-w-11 text-xl text-mintx-white/80 hover:text-mintx-accent"
            aria-label="Cerrar"
          >
            ×
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {lines.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-mintx-text-muted">
                El carrito está vacío.
              </p>
              <Link
                href="/browse?category=new-in"
                onClick={closeCart}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-mintx-accent px-6 text-xs font-bold uppercase tracking-[0.14em] text-mintx-black hover:bg-mintx-accent-hover"
              >
                Ir al catálogo
              </Link>
            </div>
          ) : (
            lines.map((line) => (
              <CartLineRow
                key={line.id}
                line={line}
                onRemove={removeLine}
                onQty={updateQuantity}
                onNavigate={closeCart}
              />
            ))
          )}
        </div>

        <footer className="shrink-0 space-y-3 border-t border-mintx-border-subtle bg-mintx-canvas p-5">
          <div className="flex items-end justify-between gap-4">
            <span className="shrink-0 text-sm font-bold">Total referencial</span>
            <ProductPrice priceUsd={total} size="sm" className="text-right" />
          </div>
          <p className="text-[11px] leading-relaxed text-mintx-text-muted">
            Coordinamos pago y envío por WhatsApp. Precio final según stock y tipo
            de cambio del día.
          </p>
          {checkoutUrl ? (
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center rounded-lg bg-mintx-black text-xs font-bold uppercase tracking-[0.14em] text-mintx-accent transition-colors hover:bg-mintx-black-soft"
            >
              Finalizar por WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-lg bg-mintx-border-subtle text-xs font-bold uppercase tracking-[0.14em] text-mintx-text-muted"
            >
              Finalizar por WhatsApp
            </button>
          )}
          {lines.length > 0 ? (
            <button
              type="button"
              onClick={clear}
              className="w-full text-xs text-mintx-text-muted underline"
            >
              Vaciar carrito
            </button>
          ) : null}
        </footer>
      </aside>
    </div>,
    document.body,
  );
}