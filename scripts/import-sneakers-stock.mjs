#!/usr/bin/env node
/**
 * Genera data/sneakers-stock-products.json desde data/import/sneakers-stock/
 * (carpeta descargada de Google Drive — ver npm run catalog:pull-sneakers)
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const IMPORT_ROOT = path.join(ROOT, "data/import/sneakers-stock");
const OUT_JSON = path.join(ROOT, "data/sneakers-stock-products.json");
const OUT_IMAGES = path.join(ROOT, "public/catalog/sneakers");

const DEFAULT_PRICE_USD = Number(process.env.SNEAKER_DEFAULT_PRICE_USD) || 180;

/** Talles EUR del Drive STOCK DISPONIBLE 👟 */
const ALL_EUR_SIZES = [
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
];

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseEur(sizeFolderName) {
  const m = sizeFolderName.match(/\((\d{2})eur/i);
  return m ? m[1] : null;
}

function inferBrand(modelName) {
  const n = modelName.toLowerCase();
  if (n.includes("amiri")) return "AMIRI";
  if (n.includes("louis vuitton") || n === "lv") return "Louis Vuitton";
  if (n.includes("dolce")) return "Dolce & Gabbana";
  if (n.includes("jordan")) return "Jordan";
  if (n.includes("adidas")) return "Adidas";
  if (n.includes("new balance")) return "New Balance";
  if (
    n.includes("nike") ||
    n.includes("air ") ||
    n.includes("dunk") ||
    n.includes("vapormax") ||
    n.includes("shox") ||
    n.includes("sb ")
  ) {
    return "Nike";
  }
  return modelName.split(" ")[0] ?? "Sneakers";
}

function extForBuffer(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return ".jpg";
  if (buf.slice(0, 4).toString("ascii") === "\x89PNG") return ".png";
  if (buf.slice(8, 12).toString("ascii") === "WEBP") return ".webp";
  if (buf.slice(4, 8).toString("ascii") === "ftyp") return ".avif";
  return ".jpg";
}

function walkFiles(dir) {
  /** @type {string[]} */
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

if (!fs.existsSync(IMPORT_ROOT)) {
  console.error(
    `No existe ${IMPORT_ROOT}. Corré: npm run catalog:pull-sneakers`,
  );
  process.exit(1);
}

if (fs.existsSync(OUT_IMAGES)) {
  for (const name of fs.readdirSync(OUT_IMAGES)) {
    fs.rmSync(path.join(OUT_IMAGES, name), { force: true });
  }
} else {
  fs.mkdirSync(OUT_IMAGES, { recursive: true });
}

const files = walkFiles(IMPORT_ROOT);

/**
 * Un producto por modelo; variantes de foto con el mismo nombre comparten grilla de talles.
 * @type {Map<string, { slug: string; name: string; brand: string; inStockSizes: Set<string>; imageBuf: Buffer; ext: string }>}
 */
const products = new Map();

for (const filePath of files) {
  const rel = path.relative(IMPORT_ROOT, filePath);
  const parts = rel.split(path.sep);
  if (parts.length < 2) continue;

  const sizeFolder = parts[0];
  const modelName = path.basename(filePath);
  const eur = parseEur(sizeFolder);
  if (!eur) continue;

  const buf = fs.readFileSync(filePath);
  const ext = extForBuffer(buf);
  const imageHash = crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
  const baseSlug = slugify(modelName) || "sneaker";
  const key = `${baseSlug}-${imageHash}`;

  if (!products.has(key)) {
    products.set(key, {
      slug: baseSlug,
      name: modelName.toUpperCase(),
      brand: inferBrand(modelName),
      inStockSizes: new Set(),
      imageBuf: buf,
      ext,
    });
  }
  products.get(key).inStockSizes.add(eur);
}

const list = [...products.entries()]
  .map(([key, p]) => {
    const imageName = `${key}${p.ext}`;
    fs.writeFileSync(path.join(OUT_IMAGES, imageName), p.imageBuf);

    const sizeAvailability = Object.fromEntries(
      ALL_EUR_SIZES.map((s) => [s, p.inStockSizes.has(s)]),
    );
    const anyStock = ALL_EUR_SIZES.some((s) => sizeAvailability[s]);

    return {
      slug: `stock-${key}`,
      name: p.name,
      brand: p.brand,
      category: "shoes",
      productType: "Sneakers",
      priceUsd: DEFAULT_PRICE_USD,
      image: `/catalog/sneakers/${imageName}`,
      sizes: [...ALL_EUR_SIZES],
      sizeAvailability,
      inStock: anyStock,
      featured: false,
      color: "—",
    };
  })
  .sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));

fs.writeFileSync(OUT_JSON, JSON.stringify(list, null, 2) + "\n");
console.log(
  `Importadas ${list.length} zapatillas (grilla ${ALL_EUR_SIZES.join("-")} EUR) → ${OUT_JSON}`,
);