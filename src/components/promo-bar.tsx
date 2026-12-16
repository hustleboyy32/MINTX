import type { CSSProperties } from "react";

const phraseSep = "    —    ";
const ticker = `ENVÍOS A TODO EL PAÍS${phraseSep}HASTA 35% OFF${phraseSep}TODOS LOS MEDIOS DE PAGO`;
const segment = `${ticker}${phraseSep}`;

/** Copias para cubrir viewports anchos y loop sin huecos */
const MARQUEE_COPIES = 8;

const marqueeStyle = {
  "--marquee-copies": MARQUEE_COPIES,
} as CSSProperties;

export function PromoBar() {
  return (
    <div
      className="relative overflow-hidden bg-mintx-accent py-2 text-mintx-black leading-none"
      role="region"
      aria-label="Promociones"
    >
      <p className="promo-marquee-static px-4 text-center text-xs font-bold tracking-[0.1em] uppercase sm:text-sm">
        {ticker}
      </p>
      <div
        className="promo-marquee-track flex w-max items-center"
        style={marqueeStyle}
      >
        {Array.from({ length: MARQUEE_COPIES }, (_, index) => (
          <span
            key={index}
            className="shrink-0 whitespace-nowrap text-xs font-bold tracking-[0.1em] uppercase sm:text-sm"
            aria-hidden={index > 0}
          >
            {segment}
          </span>
        ))}
      </div>
    </div>
  );
}