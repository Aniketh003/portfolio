"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

interface DocumentWithViewTransition {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
}

const REVEAL_DURATION_MS = 750;
const REVEAL_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const isTransitioningRef = useRef(false);
  const activeOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Wait for client hydration to resolve active theme class without mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    return () => {
      if (activeOverlayRef.current) {
        activeOverlayRef.current.remove();
        activeOverlayRef.current = null;
      }
      document.documentElement.classList.remove("theme-transitioning");
      isTransitioningRef.current = false;
    };
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  const applyThemeSync = (nextTheme: "dark" | "light") => {
    const html = document.documentElement;
    flushSync(() => {
      setTheme(nextTheme);
    });
    html.classList.toggle("dark", nextTheme === "dark");
    html.style.colorScheme = nextTheme;
  };

  const handleToggle = async () => {
    if (!mounted || isTransitioningRef.current) {
      return;
    }

    const nextTheme: "dark" | "light" = isDark ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const html = document.documentElement;
    const doc = document as DocumentWithViewTransition;

    isTransitioningRef.current = true;

    if (typeof doc.startViewTransition === "function") {
      html.classList.add("theme-transitioning");

      try {
        const transition = doc.startViewTransition(() => {
          applyThemeSync(nextTheme);
        });

        await transition.ready;

        html.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: REVEAL_DURATION_MS,
            easing: REVEAL_EASING,
            pseudoElement: "::view-transition-new(root)",
          }
        );

        await transition.finished;
      } catch {
        // Ensure theme state is still applied if a transition is aborted
        applyThemeSync(nextTheme);
      } finally {
        html.classList.remove("theme-transitioning");
        isTransitioningRef.current = false;
      }
      return;
    }

    // Graceful circular-reveal fallback when View Transitions API is unavailable
    const overlay = document.createElement("div");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.zIndex = "9998";
    overlay.style.pointerEvents = "none";
    overlay.style.backgroundColor =
      nextTheme === "dark" ? "#141210" : "#F4EFE4";
    overlay.style.willChange = "clip-path, opacity";
    overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;

    document.body.appendChild(overlay);
    activeOverlayRef.current = overlay;

    try {
      const expandAnimation = overlay.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: REVEAL_EASING,
          fill: "forwards",
        }
      );

      await expandAnimation.finished;

      html.classList.add("theme-transitioning");
      applyThemeSync(nextTheme);

      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => resolve());
      });

      const fadeOutAnimation = overlay.animate(
        { opacity: [1, 0] },
        {
          duration: 220,
          easing: "ease-out",
          fill: "forwards",
        }
      );

      await fadeOutAnimation.finished;
    } catch {
      applyThemeSync(nextTheme);
    } finally {
      overlay.remove();
      if (activeOverlayRef.current === overlay) {
        activeOverlayRef.current = null;
      }
      html.classList.remove("theme-transitioning");
      isTransitioningRef.current = false;
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      data-cursor-label="THEME"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
    >
      {mounted ? (
        <span className="relative h-[15px] w-[15px]" aria-hidden="true">
          <Sun
            className={`absolute inset-0 h-[15px] w-[15px] transition-all duration-300 ease-out ${
              isDark
                ? "rotate-0 scale-100 opacity-100"
                : "rotate-90 scale-75 opacity-0"
            }`}
            strokeWidth={1.6}
          />
          <Moon
            className={`absolute inset-0 h-[15px] w-[15px] transition-all duration-300 ease-out ${
              isDark
                ? "-rotate-90 scale-75 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
            strokeWidth={1.6}
          />
        </span>
      ) : (
        <span className="h-[15px] w-[15px]" aria-hidden="true" />
      )}
    </button>
  );
}
