"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { useClientMounted } from "@/hooks/use-client-mounted";
import { Logo } from "@/components/logo";
import { useCart } from "@/context/cart-context";
import { shopCategories, type ShopCategory } from "@/lib/products";

const mobileLabels: Record<ShopCategory, string> = {
  "new-in": "Novedades",
  shoes: "Zapatillas",
  clothing: "Ropa",
  accessories: "Accesorios",
};

function categoryHref(id: string) {
  if (id === "clothing") {
    return `/browse?category=clothing&type=${encodeURIComponent("Men - Remeras")}`;
  }
  return `/browse?category=${id}`;
}

function MenuIcon() {
  const bar = "h-px w-5 rounded-full bg-mintx-accent sm:w-[22px]";

  return (
    <span className="flex flex-col items-center gap-[5px]" aria-hidden>
      <span className={bar} />
      <span className={bar} />
      <span className={bar} />
    </span>
  );
}

function MobileMenuPanel() {
  const { openCart, count } = useCart();
  const [open, setOpen] = useState(false);
  const mounted = useClientMounted();
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const drawer =
    mounted && open
      ? createPortal(
          <>
            <button
              type="button"
              className="fixed inset-0 z-[300] bg-mintx-black/55"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
            />
            <aside
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Menú de categorías"
              className="fixed left-0 top-0 z-[310] flex h-full w-[min(88vw,20rem)] flex-col border-r border-mintx-border-subtle bg-mintx-surface-elevated shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-mintx-border-subtle px-5 py-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="inline-flex"
                  aria-label="MINTX inicio"
                >
                  <Logo size="header" linked={false} />
                </Link>
                <button
                  type="button"
                  className="min-h-10 min-w-10 text-xs font-bold tracking-wider text-mintx-text-muted"
                  onClick={() => setOpen(false)}
                >
                  Cerrar
                </button>
              </div>

              <nav
                className="flex flex-1 flex-col px-3 py-4"
                aria-label="Categorías"
              >
                {shopCategories.map((item) => (
                  <Link
                    key={item.id}
                    href={categoryHref(item.id)}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-lg px-4 text-sm font-semibold tracking-[0.08em] uppercase text-mintx-black transition-colors hover:bg-mintx-canvas"
                  >
                    {mobileLabels[item.id]}
                  </Link>
                ))}
                <Link
                  href="/browse"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex min-h-12 items-center rounded-lg px-4 text-sm font-semibold tracking-[0.08em] uppercase text-mintx-text-muted transition-colors hover:bg-mintx-canvas"
                >
                  Catálogo completo
                </Link>
              </nav>

              <div className="border-t border-mintx-border-subtle p-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openCart();
                  }}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-mintx-border-subtle bg-mintx-canvas text-sm font-bold uppercase tracking-wide text-mintx-black"
                >
                  Carrito
                  {count > 0 ? (
                    <span className="rounded-full bg-mintx-accent px-2 py-0.5 text-xs text-mintx-black">
                      {count}
                    </span>
                  ) : null}
                </button>
              </div>
            </aside>
          </>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        className="relative z-30 flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-lg md:hidden"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((v) => !v)}
      >
        <MenuIcon />
      </button>
      {drawer}
    </>
  );
}

export function MobileMenu() {
  const pathname = usePathname();
  return <MobileMenuPanel key={pathname} />;
}