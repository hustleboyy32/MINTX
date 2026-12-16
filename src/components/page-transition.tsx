"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Phase = "idle" | "leaving" | "entering";

const ENTER_MS = 560;

function isModifiedClick(e: MouseEvent) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

function isInternalRouteLink(target: EventTarget | null): string | null {
  if (!(target instanceof Element)) return null;
  const anchor = target.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return null;
  if (anchor.target === "_blank" || anchor.hasAttribute("download")) return null;
  if (anchor.dataset.noTransition === "true") return null;

  const raw = anchor.getAttribute("href");
  if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) {
    return null;
  }

  let url: URL;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return null;
  }

  if (url.origin !== window.location.origin) return null;

  return `${url.pathname}${url.search}`;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const routeKey = search ? `${pathname}?${search}` : pathname;

  const [phase, setPhase] = useState<Phase>("idle");
  const reduceMotion = usePrefersReducedMotion();
  const firstPaint = useRef(true);
  const routeRef = useRef(routeKey);
  const pathnameRef = useRef(pathname);
  const pendingLinkNav = useRef(false);
  const leaveTimer = useRef<number | null>(null);

  const clearLeaveTimer = useCallback(() => {
    if (leaveTimer.current !== null) {
      window.clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
  }, []);

  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      routeRef.current = routeKey;
      return;
    }

    if (routeRef.current === routeKey) return;

    const pathChanged = pathnameRef.current !== pathname;
    pathnameRef.current = pathname;
    routeRef.current = routeKey;

    const shouldAnimate =
      !reduceMotion && (pendingLinkNav.current || pathChanged);
    pendingLinkNav.current = false;

    clearLeaveTimer();

    if (!shouldAnimate) {
      setPhase("idle");
      return;
    }

    setPhase("entering");
    const id = window.setTimeout(() => setPhase("idle"), ENTER_MS);
    return () => window.clearTimeout(id);
  }, [routeKey, pathname, reduceMotion, clearLeaveTimer]);

  useEffect(() => {
    if (reduceMotion) return;

    const onClick = (e: MouseEvent) => {
      if (isModifiedClick(e)) return;

      const next = isInternalRouteLink(e.target);
      if (!next) return;

      const current = `${window.location.pathname}${window.location.search}`;
      if (next === current) return;

      clearLeaveTimer();
      pendingLinkNav.current = true;
      setPhase("leaving");

      leaveTimer.current = window.setTimeout(() => {
        setPhase((p) => (p === "leaving" ? "idle" : p));
      }, 900);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearLeaveTimer();
    };
  }, [reduceMotion, clearLeaveTimer]);

  const showVeil = !reduceMotion && (phase === "leaving" || phase === "entering");
  const veilLeaving = phase === "leaving";

  return (
    <>
      <div
        aria-hidden
        className={`mintx-route-veil pointer-events-none fixed inset-0 z-[340] ${
          showVeil ? (veilLeaving ? "mintx-route-veil--on" : "mintx-route-veil--exit") : ""
        }`}
      />
      <div
        className={`mintx-route-content ${
          reduceMotion
            ? ""
            : phase === "leaving"
              ? "mintx-route-content--leaving"
              : phase === "entering"
                ? "mintx-route-content--entering"
                : ""
        }`}
      >
        {children}
      </div>
    </>
  );
}