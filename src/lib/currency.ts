/** Tipo de cambio demo para precio aprox. en pesos (configurable). */
export function getUsdToArsRate(): number {
  const fromEnv = process.env.NEXT_PUBLIC_USD_ARS_RATE;
  const parsed = fromEnv ? Number(fromEnv) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1650;
}

/** Redondeo a miles para mostrar "≈ $198.000" */
export function usdToArsRounded(usd: number): number {
  const raw = usd * getUsdToArsRate();
  return Math.round(raw / 1000) * 1000;
}

export function formatUsd(amount: number): string {
  const n = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${n} USD`;
}

export function formatArsApproxFromUsd(usd: number): string {
  const ars = usdToArsRounded(usd);
  const n = new Intl.NumberFormat("es-AR", {
    maximumFractionDigits: 0,
  }).format(ars);
  return `≈ $${n} ARS`;
}