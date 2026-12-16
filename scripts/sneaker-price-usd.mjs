/** Precio USD zapatillas stock (importado vs sport). */

const IMPORTED_BRANDS = new Set([
  "AMIRI",
  "Louis Vuitton",
  "Off White",
  "Off",
  "Dolce & Gabbana",
  "Balenciaga",
  "Gucci",
  "Prada",
  "Dior",
  "Fendi",
  "Versace",
  "Givenchy",
  "Valentino",
  "Burberry",
]);

const SPORT_BRANDS = new Set([
  "Jordan",
  "Nike",
  "Adidas",
  "New Balance",
  "Asics",
  "Puma",
  "Reebok",
  "Vans",
  "Converse",
]);

export const SNEAKER_PRICE_IMPORTED_USD = 200;
export const SNEAKER_PRICE_SPORT_USD = 100;

export function inferBrand(modelName) {
  const n = modelName.toLowerCase();
  if (n.includes("off white") || n.includes("off-white")) return "Off White";
  if (n.includes("amiri")) return "AMIRI";
  if (n.includes("louis vuitton") || n === "lv") return "Louis Vuitton";
  if (n.includes("balenciaga")) return "Balenciaga";
  if (n.includes("dolce")) return "Dolce & Gabbana";
  if (n.includes("jordan")) return "Jordan";
  if (n.includes("adidas")) return "Adidas";
  if (n.includes("new balance")) return "New Balance";
  if (n.includes("asics")) return "Asics";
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

export function sneakerPriceUsd(brand, modelName = "") {
  const name = String(modelName).toLowerCase();
  const b = brand === "Off" ? "Off White" : brand;

  if (IMPORTED_BRANDS.has(b)) return SNEAKER_PRICE_IMPORTED_USD;
  if (SPORT_BRANDS.has(b)) return SNEAKER_PRICE_SPORT_USD;

  if (
    name.includes("louis vuitton") ||
    name.includes("off white") ||
    name.includes("off-white") ||
    name.includes("balenciaga") ||
    name.includes("dolce") ||
    name.includes("amiri")
  ) {
    return SNEAKER_PRICE_IMPORTED_USD;
  }
  if (
    name.includes("jordan") ||
    name.includes("nike") ||
    name.includes("adidas") ||
    name.includes("asics") ||
    name.includes("new balance") ||
    name.includes("air max") ||
    name.includes("air force") ||
    name.includes("dunk") ||
    name.includes("shox") ||
    name.includes("vapormax")
  ) {
    return SNEAKER_PRICE_SPORT_USD;
  }

  return SNEAKER_PRICE_IMPORTED_USD;
}