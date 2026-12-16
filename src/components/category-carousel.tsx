"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HomeCategoryTile } from "@/lib/home-categories";
import { homeBubbleShell } from "@/lib/home-bubble";

function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Anterior" : "Siguiente"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mintx-border-subtle bg-mintx-surface-elevated text-lg font-bold leading-none text-mintx-accent shadow-[0_4px_14px_rgba(10,10,10,0.1)] transition-colors hover:border-mintx-accent hover:bg-mintx-accent hover:text-mintx-black disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-mintx-border-subtle disabled:hover:bg-mintx-surface-elevated disabled:hover:text-mintx-accent"
    >
      {direction === "prev" ? "‹" : "›"}
    </button>
  );
}

export function CategoryCarousel({ tiles }: { tiles: HomeCategoryTile[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const overflow = max > 8;
    setHasOverflow(overflow);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setCanPrev(overflow && el.scrollLeft > 8);
    setCanNext(overflow && el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const ro = new ResizeObserver(() => updateScrollState());
    ro.observe(el);

    const t = window.setTimeout(updateScrollState, 300);

    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.clearTimeout(t);
    };
  }, [updateScrollState, tiles.length]);

  const scrollStep = useCallback(
    (direction: "prev" | "next") => {
      const el = scrollerRef.current;
      if (!el) return;

      const card = el.querySelector<HTMLElement>("[data-category-card]");
      const styles = getComputedStyle(el);
      const gap =
        Number.parseFloat(styles.columnGap || styles.gap || "12") || 12;
      const step = (card?.offsetWidth ?? 152) + gap;

      el.scrollBy({
        left: direction === "next" ? step : -step,
        behavior: "smooth",
      });

      window.setTimeout(updateScrollState, 350);
    },
    [updateScrollState],
  );

  if (tiles.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl w-full min-w-0 px-4 sm:px-6 pb-12 sm:pb-16 pt-2 sm:pt-4">
      <div
        className={`${homeBubbleShell} bg-mintx-surface-elevated px-4 py-6 sm:px-6 sm:py-7`}
      >
        <div className="mb-6 text-center sm:mb-7">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-mintx-text-muted">
            Shop
          </p>
          <h2 className="mt-1 text-2xl font-bold text-mintx-black">
            Categorías
          </h2>
        </div>

        {hasOverflow ? (
          <div className="mb-4 flex justify-center sm:mb-5">
            <div className="h-1 w-32 overflow-hidden rounded-full bg-mintx-canvas sm:w-44 md:w-56">
              <div
                className="h-full rounded-full bg-mintx-accent transition-[width] duration-200 ease-out"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>
          </div>
        ) : null}

        <div className="relative min-w-0">
          <div
            ref={scrollerRef}
            className="flex min-w-0 gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-1 pl-10 pr-12 sm:gap-4 sm:pl-12 sm:pr-14 [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          >
            {tiles.map((tile) => (
              <Link
                key={tile.href + tile.label}
                href={tile.href}
                data-category-card
                className="group w-[9rem] shrink-0 snap-start flex-col sm:w-36 md:w-[10.5rem] flex"
              >
                <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-mintx-border-subtle bg-mintx-canvas p-3 shadow-sm transition-colors group-hover:border-mintx-black">
                  <div className="relative h-full w-full">
                    <Image
                      src={tile.image}
                      alt=""
                      fill
                      className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 36vw, 10.5rem"
                      onLoad={updateScrollState}
                    />
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] font-bold tracking-[0.1em] uppercase text-mintx-black transition-colors group-hover:text-mintx-accent">
                  {tile.label}
                </p>
              </Link>
            ))}
          </div>

          {hasOverflow ? (
            <div className="absolute right-0 top-1/2 z-10 flex -translate-y-1/2 items-center pr-0.5 sm:pr-1">
              <ArrowButton
                direction="next"
                onClick={() => scrollStep("next")}
                disabled={!canNext}
              />
            </div>
          ) : null}

          {hasOverflow ? (
            <div className="absolute left-0 top-1/2 z-10 flex -translate-y-1/2 items-center pl-0.5 sm:pl-1">
              <ArrowButton
                direction="prev"
                onClick={() => scrollStep("prev")}
                disabled={!canPrev}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}