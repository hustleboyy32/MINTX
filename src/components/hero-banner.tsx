"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { homeBubbleShell } from "@/lib/home-bubble";

const panels = [
  {
    src: "/hero/panel-left.jpg",
    alt: "Streetwear urbano — look Corteiz",
    position: "object-center",
  },
  {
    src: "/hero/panel-center.png",
    alt: "Streetwear — conjunto blanco",
    position: "object-center",
  },
  {
    src: "/hero/panel-right.png",
    alt: "Streetwear — hoodie rosa",
    position: "object-center",
  },
] as const;

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const h = rect.height || 1;
      const scrollY = window.scrollY;
      const range = Math.max(h * 0.5, window.innerHeight * 0.35);
      const fromScroll = Math.min(1, scrollY / range);
      const fromExit = Math.min(1, Math.max(0, -rect.top / (h * 0.9)));
      setProgress(Math.min(1, Math.max(fromScroll * 0.95, fromExit * 0.75)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    visualViewport?.addEventListener("scroll", onScroll, { passive: true });
    visualViewport?.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      visualViewport?.removeEventListener("scroll", onScroll);
      visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  const p = reduceMotion ? 0 : progress;
  const mediaY = p * 24;
  const contentOpacity = 1 - p * 0.92;
  const contentY = p * -20;

  return (
    <section
      ref={sectionRef}
      className="relative z-0 w-full shrink-0"
      aria-label="Sneakers y streetwear"
    >
      <div
        className={`relative isolate overflow-hidden bg-mintx-black ${homeBubbleShell}`}
      >
        <div className="relative w-full aspect-[4/5] sm:aspect-[21/9] min-h-[340px] sm:min-h-[300px] sm:max-h-[min(72vh,560px)] max-h-[min(76vh,640px)] overflow-hidden">
          <div
            className="absolute inset-0 grid grid-cols-3 gap-0 will-change-transform"
            style={{
              transform: `translate3d(0, ${mediaY}px, 0)`,
            }}
          >
            {panels.map((panel) => (
              <div key={panel.src} className="relative h-full min-w-0">
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  priority
                  className={`object-cover ${panel.position}`}
                  sizes="(max-width: 640px) 33vw, 33vw"
                />
              </div>
            ))}
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[38%] bg-gradient-to-t from-mintx-black/95 via-mintx-black/30 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-gradient-to-b from-mintx-black/55 to-transparent"
            aria-hidden
          />

          <div
            className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-4 text-center text-mintx-white"
            style={{
              opacity: contentOpacity,
              transform: `translate3d(0, ${contentY}px, 0)`,
            }}
          >
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.28em] uppercase mb-3 sm:mb-4 drop-shadow-sm">
              Envíos a todo el país
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] uppercase drop-shadow-md max-w-5xl">
              Sneakers &amp;
              <br className="sm:hidden" /> Streetwear
            </h1>
            <Link
              href="/browse?category=new-in"
              className="mt-8 sm:mt-10 inline-flex min-h-12 items-center px-8 sm:px-10 rounded-full bg-mintx-white text-mintx-black font-bold text-[11px] sm:text-xs tracking-[0.14em] uppercase hover:bg-mintx-accent transition-colors shadow-lg"
            >
              Shop new arrivals
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}