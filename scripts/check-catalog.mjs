#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const amiri = JSON.parse(
  fs.readFileSync(path.join(root, "data/hype-amiri-products.json"), "utf8"),
);
const sneakers = JSON.parse(
  fs.readFileSync(path.join(root, "data/sneakers-stock-products.json"), "utf8"),
);
const products = [...amiri, ...sneakers];
const issues = [];
const slugs = new Set();

for (const p of products) {
  if (slugs.has(p.slug)) issues.push(`slug duplicado: ${p.slug}`);
  slugs.add(p.slug);
  if (!p.image) issues.push(`sin imagen: ${p.slug}`);
  else if (p.image.startsWith("/")) {
    const fp = path.join(root, "public", p.image);
    if (!fs.existsSync(fp)) issues.push(`archivo faltante: ${p.image} (${p.slug})`);
  }
  if (typeof p.priceUsd !== "number" || p.priceUsd <= 0) {
    issues.push(`precio inválido: ${p.slug}`);
  }
}

console.log(`Productos: ${products.length}`);
if (issues.length === 0) {
  console.log("Catálogo OK");
  process.exit(0);
}
console.error(`Problemas: ${issues.length}`);
for (const line of issues) console.error(` - ${line}`);
process.exit(1);