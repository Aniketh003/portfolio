"use client";

import { useEffect, useRef } from "react";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  maxOffset?: number;
}

export function Magnetic({
  children,
  className = "",
  maxOffset = 6,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const checkEnabled = () => {
      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      enabledRef.current = finePointer && !reducedMotion;
    };

    checkEnabled();
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    pointerQuery.addEventListener("change", checkEnabled);
    motionQuery.addEventListener("change", checkEnabled);

    return () => {
      pointerQuery.removeEventListener("change", checkEnabled);
      motionQuery.removeEventListener("change", checkEnabled);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !enabledRef.current) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * maxOffset * 2));
    const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * maxOffset * 2));

    el.style.transition = "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block will-change-transform ${className}`.trim()}
    >
      {children}
    </div>
  );
}
