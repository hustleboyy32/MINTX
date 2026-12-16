import { getProducts, productTypeLabel, type ShopCategory } from "@/lib/products";

export type HomeCategoryTile = {
  label: string;
  href: string;
  image: string;
};

function coverImage(
  category: ShopCategory | "shoes" | "clothing" | "accessories",
  productType?: string,
): string {
  const list = getProducts({
    category: category === "new-in" ? undefined : (category as ShopCategory),
    productType,
  });
  if (category === "shoes") {
    return getProducts({ category: "shoes" })[0]?.image ?? "";
  }
  if (category === "clothing" || category === "accessories") {
    return (
      getProducts({
        category: category as ShopCategory,
        productType,
      })[0]?.image ?? ""
    );
  }
  return list[0]?.image ?? "";
}

export const homeCategoryTiles: HomeCategoryTile[] = [
  {
    label: "Zapatillas",
    href: "/browse?category=shoes",
    image: coverImage("shoes"),
  },
  {
    label: "Buzos",
    href: `/browse?category=clothing&type=${encodeURIComponent("Men - Buzos")}`,
    image: coverImage("clothing", "Men - Buzos"),
  },
  {
    label: productTypeLabel("Men - Remeras"),
    href: `/browse?category=clothing&type=${encodeURIComponent("Men - Remeras")}`,
    image: coverImage("clothing", "Men - Remeras"),
  },
  {
    label: "Bolsos",
    href: `/browse?category=accessories&type=${encodeURIComponent("Bolsos")}`,
    image: coverImage("accessories", "Bolsos"),
  },
  {
    label: "Shorts",
    href: `/browse?category=clothing&type=${encodeURIComponent("Men - Shorts")}`,
    image: coverImage("clothing", "Men - Shorts"),
  },
  {
    label: "Gorras",
    href: `/browse?category=accessories&type=${encodeURIComponent("Hats")}`,
    image: coverImage("accessories", "Hats"),
  },
  {
    label: "Camperas",
    href: `/browse?category=clothing&type=${encodeURIComponent("Men - Camperas")}`,
    image: coverImage("clothing", "Men - Camperas"),
  },
  {
    label: "Pantalones",
    href: `/browse?category=clothing&type=${encodeURIComponent("Men - Pantalones")}`,
    image: coverImage("clothing", "Men - Pantalones"),
  },
].filter((t) => t.image);