import type { Metadata } from "next";
import { Suspense } from "react";
import {
  BrowseToolbarDesktop,
  BrowseToolbarMobile,
} from "@/components/browse-toolbar";
import { ProductGrid } from "@/components/product-grid";
import { getProducts, productTypeLabel, type ShopCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Sneakers, ropa y accesorios MINTX. Filtrá por marca y talle.",
};

type SearchParams = Promise<{
  category?: string;
  type?: string;
  brand?: string;
  q?: string;
  size?: string;
}>;

function browseTitle(params: {
  category?: string;
  type?: string;
}) {
  if (params.type != null) return productTypeLabel(params.type);
  if (params.category === "new-in") return "New In";
  if (params.category)
    return params.category.charAt(0).toUpperCase() + params.category.slice(1);
  return "Todo el catálogo";
}

async function BrowseResults({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const list = getProducts({
    category: params.category as ShopCategory | undefined,
    productType: params.type,
    brand: params.brand,
    q: params.q,
    size: params.size,
  });

  const title = browseTitle(params);

  return (
  <>
      <header className="mb-4 lg:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight lg:hidden">
          {title}
        </h1>
        <p className="text-sm text-mintx-text-muted mt-0.5 lg:mt-2">
          {list.length} producto{list.length === 1 ? "" : "s"}
        </p>
      </header>
      <ProductGrid products={list} />
    </>
  );
}

export default function BrowsePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-4 pb-10 lg:py-12">
      <h1 className="hidden lg:block text-2xl sm:text-3xl font-bold tracking-tight mb-8">
        Catálogo
      </h1>
      <h2 className="sr-only">Filtros y resultados</h2>

      <Suspense
        fallback={
          <div className="lg:hidden h-28 mb-4 animate-pulse bg-mintx-canvas-muted rounded-lg" />
        }
      >
        <BrowseToolbarMobile />
      </Suspense>

      <div className="grid lg:grid-cols-[220px_minmax(0,1fr)] gap-8 lg:gap-10">
        <Suspense
          fallback={
            <div className="hidden lg:block h-40 animate-pulse bg-mintx-canvas-muted rounded-lg" />
          }
        >
          <BrowseToolbarDesktop />
        </Suspense>
        <div className="min-w-0">
          <Suspense
            fallback={
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square bg-mintx-canvas-muted animate-pulse rounded-xl"
                  />
                ))}
              </div>
            }
          >
            <BrowseResults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}