"use client";

import { useEffect, useRef } from "react";

interface ParallaxCardProps {
  children: React.ReactNode;
  maxShiftPx?: number;
}

export function ParallaxCard({
  children,
  maxShiftPx = 12,
}: ParallaxCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / 520));
      const shift = progress * maxShiftPx;
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [maxShiftPx]);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}
