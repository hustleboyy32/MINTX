import type { ReactNode } from "react";
import { homeBubbleShell } from "@/lib/home-bubble";

const items = [
  {
    title: "100% original",
    icon: (
      <>
        <path
          d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
      </>
    ),
  },
  {
    title: "Envíos en el día CABA y GBA",
    icon: (
      <>
        <path
          d="M2 8h12v8H2V8z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M14 10h4l2 3v3h-6v-6z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="6" cy="17" r="1.5" fill="currentColor" />
        <circle cx="17" cy="17" r="1.5" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Todos los medios de pago y crypto",
    icon: (
      <path
        d="M3 6h18v12H3V6zm2 2v8h14V8H5zm2 2h6v4H7v-4z"
        fill="currentColor"
      />
    ),
  },
  {
    title: "Showroom Puerto Madero · retiro gratis",
    icon: (
      <path
        d="M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2M4 8h16v10H4V8zm4 4h8"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    ),
  },
] as const;

function TrustIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-7 w-7 items-center justify-center shrink-0" aria-hidden>
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-mintx-accent">
        {children}
      </svg>
    </span>
  );
}

function cellBorderClass(index: number) {
  const col = index % 2;
  const row = index >= 2;
  return [
    col === 1 ? "border-l border-mintx-border-subtle/50" : "",
    row ? "border-t border-mintx-border-subtle/50 md:border-t-0" : "",
    index > 0 ? "md:border-l md:border-mintx-border-subtle/50" : "",
  ].join(" ");
}

type TrustBarProps = {
  /** Tarjeta flotante en home (burbuja) */
  bubble?: boolean;
};

export function TrustBar({ bubble = false }: TrustBarProps) {
  if (bubble) {
    return (
      <section aria-label="Beneficios de compra">
        <div
          className={`${homeBubbleShell} bg-mintx-surface-elevated py-5 sm:py-6`}
        >
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {items.map((item, index) => (
              <li
                key={item.title}
                className={`flex min-h-[5.5rem] flex-col items-center justify-center gap-2.5 px-3 sm:px-5 text-center ${cellBorderClass(index)}`}
              >
                <TrustIcon>{item.icon}</TrustIcon>
                <span className="text-[11px] sm:text-[13px] font-medium leading-snug text-mintx-black">
                  {item.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      className="bg-mintx-canvas border-b border-mintx-border-subtle"
      aria-label="Beneficios de compra"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item) => (
            <li
              key={item.title}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left bg-mintx-surface-elevated border border-mintx-border-subtle rounded-lg px-4 py-5 min-h-[88px] justify-center sm:justify-start"
            >
              <TrustIcon>{item.icon}</TrustIcon>
              <span className="text-xs sm:text-sm font-medium text-mintx-black leading-snug">
                {item.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}