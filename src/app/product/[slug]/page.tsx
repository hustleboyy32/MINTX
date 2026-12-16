import Link from "next/link";
import { ProductImage } from "@/components/product-image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPurchase } from "@/components/product-purchase";
import { getProductBySlug, productTypeLabel, products } from "@/lib/products";
import { formatUsd } from "@/lib/currency";
import { absoluteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Producto" };
  return {
    title: `${product.brand} ${product.name}`,
    description: `${productTypeLabel(product.productType)} · ${formatUsd(product.priceUsd)} · MINTX Argentina`,
    openGraph: {
      title: product.name,
      images: [{ url: absoluteUrl(product.image), alt: product.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 lg:py-12">
      <nav className="text-xs text-mintx-text-muted mb-6">
        <Link href="/browse" className="hover:underline">
          Catálogo
        </Link>
        <span className="mx-2">/</span>
        <span className="uppercase tracking-wide">{product.brand}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="bg-mintx-surface-elevated border border-mintx-border-subtle aspect-square relative rounded-lg overflow-hidden">
          <ProductImage
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="object-contain p-10"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-mintx-text-muted uppercase">
            {product.brand}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-2 leading-tight">
            {product.name}
          </h1>
          <div className="mt-8">
            <ProductPurchase key={product.slug} product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}