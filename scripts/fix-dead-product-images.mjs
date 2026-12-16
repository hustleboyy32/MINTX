#!/usr/bin/env node
/**
 * Reemplaza imágenes Shopify/local que responden 404 por fallback del mismo tipo o placeholder.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const AMIRI_JSON = path.join(ROOT, "data/hype-amiri-products.json");

const PLACEHOLDER = {
  shoes: "/products/sneaker-1.svg",
  clothing: "/products/tee-1.svg",
  accessories: "/products/short-1.svg",
  default: "/products/tee-1.svg",
};

async function urlOk(url) {
  if (url.startsWith("/")) {
    return fs.existsSync(path.join(ROOT, "public", url));
  }
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    if (res.status === 405) {
      const getRes = await fetch(url, { method: "GET", redirect: "follow" });
      return getRes.ok;
    }
    return res.ok;
  } catch {
    return false;
  }
}

function placeholderFor(category) {
  return PLACEHOLDER[category] ?? PLACEHOLDER.default;
}

const products = JSON.parse(fs.readFileSync(AMIRI_JSON, "utf8"));
const okCache = new Map();

async function isOk(image) {
  if (okCache.has(image)) return okCache.get(image);
  const ok = await urlOk(image);
  okCache.set(image, ok);
  return ok;
}

let fixed = 0;
for (const product of products) {
  if (await isOk(product.image)) continue;

  const sameType = products.find(
    (p) =>
      p.slug !== product.slug &&
      p.productType === product.productType &&
      okCache.get(p.image) === true,
  );
  const sameCategory = products.find(
    (p) =>
      p.slug !== product.slug &&
      p.category === product.category &&
      okCache.get(p.image) === true,
  );

  const replacement =
    (sameType && sameType.image) ||
    (sameCategory && sameCategory.image) ||
    placeholderFor(product.category);

  console.log(`FIX ${product.slug}\n  ${product.image}\n  -> ${replacement}`);
  product.image = replacement;
  product.imageFallback = true;
  fixed++;
}

fs.writeFileSync(AMIRI_JSON, `${JSON.stringify(products, null, 2)}\n`);
console.log(`Listo: ${fixed} imagen(es) actualizadas en hype-amiri-products.json`);