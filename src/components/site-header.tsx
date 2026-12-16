"use client";

import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { HeaderNavLinks } from "@/components/header-nav-links";
import { CartIcon } from "@/components/icons/cart-icon";
import { useCart } from "@/context/cart-context";

export function SiteHeader() {
  const { count, hydrated, toggleCart, isOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-mintx-black-soft bg-mintx-black">
      <div className="mx-auto grid h-[3.75rem] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center justify-start gap-3 sm:gap-4">
          <MobileMenu />
          <Suspense fallback={null}>
            <HeaderNavLinks />
          </Suspense>
        </div>

        <div className="relative z-[60] flex shrink-0 justify-center px-1">
          <Logo inverse size="header" className="max-w-[min(52vw,11rem)] truncate" />
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => toggleCart()}
            aria-expanded={isOpen}
            className="relative z-[60] flex min-h-11 min-w-11 touch-manipulation items-center justify-center rounded-lg border border-mintx-white/25 text-mintx-accent transition-colors hover:border-mintx-accent hover:text-mintx-accent-bright"
            aria-label={
              count > 0
                ? `Carrito, ${count} artículo${count === 1 ? "" : "s"}`
                : "Abrir carrito"
            }
          >
            <CartIcon className="h-[1.35rem] w-[1.35rem]" />
            {hydrated && count > 0 ? (
              <span
                className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-mintx-accent px-1 text-[10px] font-bold leading-none text-mintx-black ring-2 ring-mintx-black"
                aria-hidden
              >
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}