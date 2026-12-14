"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "dot" | "label" | "hidden";

interface CursorTarget {
  mode: CursorMode;
  label: string;
}

interface SpringPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [data-cursor="text"]';

function resolveCursorTarget(target: EventTarget | null): CursorTarget {
  if (!(target instanceof Element)) {
    return { mode: "dot", label: "" };
  }

  if (target.closest(TEXT_INPUT_SELECTOR)) {
    return { mode: "hidden", label: "" };
  }

  if (target.closest('[data-cursor="dot"]')) {
    return { mode: "dot", label: "" };
  }

  const labeled = target.closest<HTMLElement>("[data-cursor-label]");
  if (labeled) {
    const customLabel = labeled.dataset.cursorLabel?.trim();
    if (customLabel) {
      return { mode: "label", label: customLabel };
    }
  }

  if (target.closest('[data-cursor="view"]') || target.closest("figure img")) {
    return { mode: "label", label: "VIEW ↗" };
  }

  if (target.closest('a[href^="mailto:"]')) {
    return { mode: "label", label: "SEND" };
  }

  if (target.closest("a[download]")) {
    return { mode: "label", label: "DOWNLOAD" };
  }

  if (target.closest('button, [role="button"]')) {
    return { mode: "label", label: "CLICK" };
  }

  const anchor = target.closest<HTMLAnchorElement>('a[href], [role="link"]');
  if (anchor) {
    const isExternal = anchor.getAttribute("target") === "_blank";
    return { mode: "label", label: isExternal ? "OPEN ↗" : "OPEN →" };
  }

  return { mode: "dot", label: "" };
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const circleNodeRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  const pointerRef = useRef({ x: -100, y: -100, hasMoved: false });
  const springRef = useRef<SpringPoint>({ x: -100, y: -100, vx: 0, vy: 0 });

  const modeRef = useRef<CursorMode>("dot");
  const labelTextRef = useRef("");
  const visibleRef = useRef(false);
  const pressedRef = useRef(false);
  const pointerDownRef = useRef(false);

  useEffect(() => {
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const desktopWidthQuery = window.matchMedia("(min-width: 1024px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const evaluateEligibility = () => {
      setEnabled(
        finePointerQuery.matches &&
          desktopWidthQuery.matches &&
          !reducedMotionQuery.matches
      );
    };

    evaluateEligibility();

    finePointerQuery.addEventListener("change", evaluateEligibility);
    desktopWidthQuery.addEventListener("change", evaluateEligibility);
    reducedMotionQuery.addEventListener("change", evaluateEligibility);

    return () => {
      finePointerQuery.removeEventListener("change", evaluateEligibility);
      desktopWidthQuery.removeEventListener("change", evaluateEligibility);
      reducedMotionQuery.removeEventListener("change", evaluateEligibility);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;

    if (!enabled) {
      html.classList.remove("custom-cursor-active", "custom-cursor-selecting");
      return;
    }

    html.classList.add("custom-cursor-active");

    const applyTarget = ({ mode, label }: CursorTarget) => {
      if (modeRef.current !== mode) {
        modeRef.current = mode;
        rootRef.current?.setAttribute("data-mode", mode);
      }
      if (labelTextRef.current !== label) {
        labelTextRef.current = label;
        if (labelRef.current) {
          labelRef.current.textContent = label;
        }
      }
    };

    const applyVisible = (nextVisible: boolean) => {
      if (visibleRef.current === nextVisible) return;
      visibleRef.current = nextVisible;
      rootRef.current?.setAttribute(
        "data-visible",
        nextVisible ? "true" : "false"
      );
    };

    const applyPressed = (nextPressed: boolean) => {
      if (pressedRef.current === nextPressed) return;
      pressedRef.current = nextPressed;
      rootRef.current?.setAttribute(
        "data-pressed",
        nextPressed ? "true" : "false"
      );
    };

    const syncTransform = () => {
      if (circleNodeRef.current) {
        circleNodeRef.current.style.transform = `translate3d(${springRef.current.x}px, ${springRef.current.y}px, 0)`;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      const { clientX, clientY } = e;
      pointerRef.current.x = clientX;
      pointerRef.current.y = clientY;

      if (!pointerRef.current.hasMoved) {
        pointerRef.current.hasMoved = true;
        springRef.current = { x: clientX, y: clientY, vx: 0, vy: 0 };
        syncTransform();
      }

      applyVisible(true);

      const selection = window.getSelection();
      const isSelecting =
        pointerDownRef.current && Boolean(selection && !selection.isCollapsed);

      if (isSelecting) {
        html.classList.add("custom-cursor-selecting");
        applyTarget({ mode: "hidden", label: "" });
        return;
      }

      applyTarget(resolveCursorTarget(e.target));
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointerDownRef.current = true;
      applyPressed(true);
    };

    const handlePointerUp = () => {
      pointerDownRef.current = false;
      applyPressed(false);
      html.classList.remove("custom-cursor-selecting");

      if (pointerRef.current.hasMoved) {
        const el = document.elementFromPoint(
          pointerRef.current.x,
          pointerRef.current.y
        );
        applyTarget(resolveCursorTarget(el));
      }
    };

    const handleSelectionChange = () => {
      const selection = window.getSelection();
      const isSelecting =
        pointerDownRef.current && Boolean(selection && !selection.isCollapsed);

      if (isSelecting) {
        html.classList.add("custom-cursor-selecting");
        applyTarget({ mode: "hidden", label: "" });
      } else if (!pointerDownRef.current) {
        html.classList.remove("custom-cursor-selecting");
      }
    };

    const handleScroll = () => {
      if (!pointerRef.current.hasMoved || !visibleRef.current) return;
      if (html.classList.contains("custom-cursor-selecting")) return;

      const el = document.elementFromPoint(
        pointerRef.current.x,
        pointerRef.current.y
      );
      applyTarget(resolveCursorTarget(el));
    };

    const handleMouseLeave = () => {
      applyVisible(false);
      applyPressed(false);
      pointerDownRef.current = false;
      html.classList.remove("custom-cursor-selecting");
    };

    const handleBlur = () => {
      applyVisible(false);
      applyPressed(false);
      pointerDownRef.current = false;
      html.classList.remove("custom-cursor-selecting");
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      if (pointerRef.current.hasMoved) {
        const ax = (pointerRef.current.x - springRef.current.x) * 0.24;
        const ay = (pointerRef.current.y - springRef.current.y) * 0.24;
        const damp = Math.pow(0.74, dt);

        springRef.current.vx = (springRef.current.vx + ax * dt) * damp;
        springRef.current.vy = (springRef.current.vy + ay * dt) * damp;
        springRef.current.x += springRef.current.vx * dt;
        springRef.current.y += springRef.current.vy * dt;

        syncTransform();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", handleBlur);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("selectionchange", handleSelectionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("selectionchange", handleSelectionChange);
      html.classList.remove("custom-cursor-active", "custom-cursor-selecting");
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-mode="dot"
      data-visible="false"
      data-pressed="false"
      className="editorial-cursor"
    >
      <div ref={circleNodeRef} className="editorial-cursor-node">
        <div className="editorial-cursor-circle">
          <span ref={labelRef} className="editorial-cursor-label" />
        </div>
      </div>
    </div>
  );
}
