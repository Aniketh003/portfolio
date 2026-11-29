"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type CurtainPhase = "idle" | "exiting" | "entering";

function getRouteLabel(pathname: string): string {
  if (pathname === "/") return "INDEX";
  if (pathname === "/projects") return "PROJECTS";
  if (pathname.startsWith("/projects/")) return "CASE STUDY";
  if (pathname === "/about") return "ABOUT";
  return "LOADING";
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>("idle");
  const [routeLabel, setRouteLabel] = useState("INDEX");
  const [routeKey, setRouteKey] = useState(0);

  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);
  const navTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
    };

    const onPopState = () => {
      isPopStateRef.current = true;
    };

    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const target = e.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      if (
        anchor.target &&
        anchor.target !== "_self"
      ) {
        return;
      }

      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (parsedUrl.origin !== window.location.origin) {
        return;
      }

      // Skip anchor jumps on the current route
      if (
        parsedUrl.pathname === window.location.pathname &&
        parsedUrl.search === window.location.search
      ) {
        return;
      }

      e.preventDefault();
      clearTimers();

      const nextPath = `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
      isPopStateRef.current = false;
      setRouteLabel(getRouteLabel(parsedUrl.pathname));
      setCurtainPhase("exiting");

      navTimerRef.current = window.setTimeout(() => {
        router.push(nextPath);
      }, 220);

      // Guarantee curtain cannot remain stuck if route change is aborted
      safetyTimerRef.current = window.setTimeout(() => {
        setCurtainPhase("idle");
      }, 1500);
    };

    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onDocumentClick);

    return () => {
      clearTimers();
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onDocumentClick);
    };
  }, [router]);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) {
      return;
    }
    prevPathnameRef.current = pathname;

    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }

    const wasPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (!wasPopState) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    const rafId = window.requestAnimationFrame(() => {
      setRouteKey((prev) => prev + 1);
      setCurtainPhase("entering");

      enterTimerRef.current = window.setTimeout(() => {
        setCurtainPhase("idle");
      }, 420);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
      }
    };
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        data-phase={curtainPhase}
        className="page-curtain fixed inset-x-0 bottom-0 top-16 z-30 flex items-center justify-center border-t border-[var(--border)] bg-[var(--bg)]"
      >
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[var(--text-tertiary)]">
          {routeLabel}
        </span>
      </div>

      <div
        key={routeKey}
        className={routeKey > 0 ? "page-enter-stagger" : undefined}
      >
        {children}
      </div>
    </>
  );
}
