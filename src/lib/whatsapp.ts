import type { CartLine } from "@/context/cart-context";
import { formatArsApproxFromUsd, formatUsd } from "@/lib/currency";

const DEFAULT_NUMBER = "5491100000000";

export function getWhatsAppNumber(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ??
    DEFAULT_NUMBER;
  return raw;
}

export function buildCartMessage(lines: CartLine[], total: number): string {
  const items = lines
    .map(
      (line, i) =>
        `${i + 1}. ${line.product.brand} — ${line.product.name}\n   Talle: ${line.size} · ${formatUsd(line.product.priceUsd)} (${formatArsApproxFromUsd(line.product.priceUsd)}) × ${line.quantity}`,
    )
    .join("\n\n");

  return [
    "Hola MINTX 👋 Quiero comprar / consultar disponibilidad:",
    "",
    items,
    "",
    `Total referencial: ${formatUsd(total)} (${formatArsApproxFromUsd(total)})`,
    "Envío: Argentina",
    "",
    "Gracias!",
  ].join("\n");
}

export function buildProductMessage(
  brand: string,
  name: string,
  size: string,
  priceUsd: number,
): string {
  return [
    "Hola MINTX 👋 Me interesa este producto:",
    "",
    `${brand} — ${name}`,
    `Talle: ${size}`,
    `Precio: ${formatUsd(priceUsd)} (${formatArsApproxFromUsd(priceUsd)})`,
    "",
    "¿Hay stock? ¿Cómo es el envío?",
  ].join("\n");
}

export function whatsAppUrl(text: string): string {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}