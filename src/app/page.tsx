import Link from "next/link";
import { HeroBanner } from "@/components/hero-banner";
import { ProductGrid } from "@/components/product-grid";
import { TrustBar } from "@/components/trust-bar";
import { CategoryCarousel } from "@/components/category-carousel";
import { homeCategoryTiles } from "@/lib/home-categories";
import { getHomeHighlights } from "@/lib/products";
import { homeBlockSpacingTop, homeStackInset } from "@/lib/home-bubble";

const highlights = getHomeHighlights(8);

export default function Home() {
  return (
    <div>
      <div
        className={`mx-auto flex max-w-7xl flex-col ${homeStackInset}`}
      >
        <HeroBanner />
        <TrustBar bubble />
      </div>

      <section
        className={`mx-auto max-w-7xl px-4 sm:px-6 pb-12 sm:pb-16 ${homeBlockSpacingTop}`}
      >
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-mintx-text-muted">
              New In
            </h2>
            <p className="text-2xl font-bold mt-1">Destacados</p>
          </div>
          <Link
            href="/browse"
            className="text-xs font-bold tracking-[0.14em] uppercase underline hover:text-mintx-accent shrink-0"
          >
            Ver todo
          </Link>
        </div>
        <ProductGrid products={highlights} />
      </section>

      <CategoryCarousel tiles={homeCategoryTiles} />
    </div>
  );
}