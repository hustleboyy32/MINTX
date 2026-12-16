"use client";

import { useCart } from "@/context/cart-context";

export function CartToast() {
  const { addedToast, dismissToast, openCart, isOpen } = useCart();

  if (!addedToast || isOpen) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 right-4 z-[315] mx-auto flex max-w-md items-center gap-3 rounded-xl border border-mintx-border-subtle bg-mintx-black px-4 py-3 text-mintx-white shadow-xl sm:left-auto sm:right-6"
    >
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-mintx-accent">
          Agregado al carrito
        </p>
        <p className="truncate text-sm font-medium">{addedToast.title}</p>
        <p className="text-xs text-mintx-white/70">Talle {addedToast.size}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          openCart();
          dismissToast();
        }}
        className="shrink-0 rounded-lg bg-mintx-accent px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-mintx-black"
      >
        Ver
      </button>
      <button
        type="button"
        onClick={dismissToast}
        className="min-h-10 min-w-8 shrink-0 text-lg text-mintx-white/60 hover:text-mintx-white"
        aria-label="Cerrar aviso"
      >
        ×
      </button>
    </div>
  );
}