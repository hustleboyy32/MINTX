"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { shopCategories } from "@/lib/products";

function categoryHref(id: string) {
  if (id === "clothing") {
    return `/browse?category=clothing&type=${encodeURIComponent("Men - Remeras")}`;
  }
  return `/browse?category=${id}`;
}

export function HeaderNavLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const onBrowse = pathname === "/browse";

  return (
    <nav
      className="hidden items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.12em] lg:gap-6 md:flex lg:text-[11px]"
      aria-label="Principal"
    >
      {shopCategories.map((item) => {
        const href = categoryHref(item.id);
        const active =
          onBrowse &&
          (activeCategory === item.id ||
            (item.id === "new-in" && activeCategory === "new-in"));

        return (
          <Link
            key={item.id}
            href={href}
            className={`whitespace-nowrap text-mintx-white/85 transition-colors hover:text-mintx-accent ${
              active ? "text-mintx-accent" : ""
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}