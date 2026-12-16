"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  brands,
  browseFilterSizes,
  clothingTypes,
  productTypeLabel,
  shopCategories,
  type ShopCategory,
} from "@/lib/products";

function useBrowseFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") as ShopCategory | null;
  const productType = searchParams.get("type");
  const brand = searchParams.get("brand");
  const size = searchParams.get("size");
  const q = searchParams.get("q") ?? "";

  function update(params: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(params).forEach(([key, value]) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });
    router.push(`/browse?${next.toString()}`);
  }

  return { category, productType, brand, size, q, update };
}

function sizeFilterLabel(category: ShopCategory | null) {
  return category === "shoes" ? "Talle (EU)" : "Talle";
}

export function BrowseToolbarMobile() {
  const { category, productType, brand, size, q, update } = useBrowseFilters();
  const sizeOptions = browseFilterSizes(category);

  return (
    <div className="lg:hidden sticky top-16 z-40 -mx-4 px-4 py-3 mb-4 border-b border-mintx-border-subtle bg-mintx-canvas/95 backdrop-blur-md supports-[backdrop-filter]:bg-mintx-canvas/85">
      <input
        key={`m-search-${q}`}
        type="search"
        defaultValue={q}
        placeholder="Buscar marca o modelo…"
        aria-label="Buscar productos"
        className="w-full border border-mintx-border-subtle bg-mintx-surface-elevated rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-mintx-black"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            update({ q: (e.target as HTMLInputElement).value || null });
          }
        }}
      />

      <div
        className="mt-3 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Sección"
      >
        {shopCategories.map((c) => {
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                update({
                  category: c.id,
                  type: c.id === "clothing" ? "Men - Remeras" : null,
                  size: null,
                })
              }
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase transition-colors ${
                active
                  ? "bg-mintx-black text-mintx-accent"
                  : "bg-mintx-surface-elevated text-mintx-text-muted border border-mintx-border-subtle"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1 min-w-0">
          <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-mintx-text-muted">
            Marca
          </span>
          <select
            value={brand ?? ""}
            onChange={(e) => update({ brand: e.target.value || null })}
            className="w-full border border-mintx-border-subtle bg-mintx-surface-elevated rounded-lg px-2.5 py-2 text-sm focus:outline-none focus:border-mintx-black"
          >
            <option value="">Todas</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 min-w-0">
          <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-mintx-text-muted">
            {sizeFilterLabel(category)}
          </span>
          <select
            value={size ?? ""}
            onChange={(e) => update({ size: e.target.value || null })}
            className="w-full border border-mintx-border-subtle bg-mintx-surface-elevated rounded-lg px-2.5 py-2 text-sm focus:outline-none focus:border-mintx-black"
          >
            <option value="">Todos</option>
            {sizeOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        {category === "clothing" ? (
          <label className="col-span-2 flex flex-col gap-1">
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-mintx-text-muted">
              Tipo
            </span>
            <select
              value={productType ?? ""}
              onChange={(e) =>
                update({
                  category: "clothing",
                  type: e.target.value || null,
                })
              }
              className="w-full border border-mintx-border-subtle bg-mintx-surface-elevated rounded-lg px-2.5 py-2 text-sm focus:outline-none focus:border-mintx-black"
            >
              <option value="">Todo clothing</option>
              {clothingTypes.map((t) => (
                <option key={t} value={t}>
                  {productTypeLabel(t)}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
    </div>
  );
}

export function BrowseToolbarDesktop() {
  const { category, productType, brand, size, q, update } = useBrowseFilters();
  const sizeOptions = browseFilterSizes(category);

  return (
    <aside className="hidden lg:block space-y-6 lg:sticky lg:top-28 self-start">
      <div>
        <label
          htmlFor="search-products-desktop"
          className="text-xs font-bold tracking-[0.14em] uppercase block mb-2"
        >
          Buscar
        </label>
        <input
          key={`d-search-${q}`}
          id="search-products-desktop"
          type="search"
          defaultValue={q}
          placeholder="Marca o modelo..."
          className="w-full border border-mintx-border-subtle bg-mintx-surface-elevated rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-mintx-black"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              update({ q: (e.target as HTMLInputElement).value || null });
            }
          }}
        />
      </div>

      <div>
        <p className="text-xs font-bold tracking-[0.14em] uppercase mb-2">
          Sección
        </p>
        <ul className="space-y-1 text-sm">
          {shopCategories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() =>
                  update({
                    category: c.id,
                    type: c.id === "clothing" ? "Men - Remeras" : null,
                    size: null,
                  })
                }
                className={`hover:underline ${
                  category === c.id ? "font-bold" : "text-mintx-text-muted"
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {category === "clothing" ? (
        <div>
          <p className="text-xs font-bold tracking-[0.14em] uppercase mb-2">
            Clothing
          </p>
          <ul className="space-y-1 text-sm max-h-52 overflow-y-auto">
            <li>
              <button
                type="button"
                onClick={() => update({ type: null })}
                className={`hover:underline ${!productType ? "font-bold" : "text-mintx-text-muted"}`}
              >
                Todo clothing
              </button>
            </li>
            {clothingTypes.map((t) => (
              <li key={t}>
                <button
                  type="button"
                  onClick={() => update({ type: t, category: "clothing" })}
                  className={`hover:underline text-left ${
                    productType === t ? "font-bold" : "text-mintx-text-muted"
                  }`}
                >
                  {productTypeLabel(t)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <p className="text-xs font-bold tracking-[0.14em] uppercase mb-2">
          {sizeFilterLabel(category)}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => update({ size: null })}
            className={`min-h-9 px-2.5 text-xs font-semibold rounded-md border transition-colors ${
              !size
                ? "border-mintx-black bg-mintx-black text-mintx-white"
                : "border-mintx-border-subtle bg-white hover:border-mintx-black"
            }`}
          >
            Todos
          </button>
          {sizeOptions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => update({ size: s })}
              className={`min-h-9 min-w-9 px-2 text-xs font-semibold rounded-md border transition-colors ${
                size === s
                  ? "border-mintx-black bg-mintx-black text-mintx-white"
                  : "border-mintx-border-subtle bg-white hover:border-mintx-black"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold tracking-[0.14em] uppercase mb-2">
          Marca
        </p>
        <ul className="space-y-1 text-sm max-h-[min(50vh,20rem)] overflow-y-auto pr-1">
          <li>
            <button
              type="button"
              onClick={() => update({ brand: null })}
              className={`hover:underline ${!brand ? "font-bold" : "text-mintx-text-muted"}`}
            >
              Todas
            </button>
          </li>
          {brands.map((b) => (
            <li key={b}>
              <button
                type="button"
                onClick={() => update({ brand: b })}
                className={`hover:underline ${
                  brand === b ? "font-bold" : "text-mintx-text-muted"
                }`}
              >
                {b}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

/** @deprecated use BrowseToolbarMobile + BrowseToolbarDesktop */
export function BrowseToolbar() {
  return (
    <>
      <BrowseToolbarMobile />
      <BrowseToolbarDesktop />
    </>
  );
}