"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "loading" | "exiting" | "done";

export function IntroPreloader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [readyLabel, setReadyLabel] = useState("Loading field notes");

  const barRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const hasExitedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    setReadyLabel("Ready");
    if (barRef.current) {
      barRef.current.style.transform = "scaleX(1)";
    }
    if (percentRef.current) {
      percentRef.current.textContent = "100%";
    }
    setPhase("exiting");
    exitTimerRef.current = window.setTimeout(() => {
      setPhase("done");
    }, 660);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Bypass intro immediately when user prefers reduced motion
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    let docReady = document.readyState === "complete";
    let fontsReady = false;
    let rafId = 0;
    let progress = 0;
    const startTime = performance.now();

    const onWindowLoad = () => {
      docReady = true;
    };

    if (!docReady) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          fontsReady = true;
        })
        .catch(() => {
          fontsReady = true;
        });
    } else {
      fontsReady = true;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const tick = (now: number) => {
      if (hasExitedRef.current) return;

      const elapsed = now - startTime;
      const assetsReady = (docReady && fontsReady) || elapsed > 2100;
      const minShowcaseElapsed = elapsed >= 680;

      const target = assetsReady && minShowcaseElapsed ? 100 : 88;
      const speed = assetsReady && minShowcaseElapsed ? 0.22 : 0.085;
      progress += (target - progress) * speed;

      if (target === 100 && progress > 99.3) {
        progress = 100;
      }

      const rounded = Math.min(100, Math.round(progress));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${(progress / 100).toFixed(4)})`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${String(rounded).padStart(2, "0")}%`;
      }

      if (progress >= 100) {
        window.setTimeout(triggerExit, 120);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", onWindowLoad);
      window.removeEventListener("keydown", onKeyDown);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [triggerExit]);

  useEffect(() => {
    if (phase === "done") {
      document.documentElement.style.overflow = "";
    }
  }, [phase]);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      data-exiting={phase === "exiting" ? "true" : "false"}
      className="intro-curtain fixed inset-0 z-[9990] flex flex-col justify-between bg-[var(--bg)] px-5 py-6 text-[var(--text-primary)] sm:px-8 sm:py-8"
    >
      {/* Subtle geometric background detail */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] sm:h-[420px] sm:w-[420px]"
      >
        <circle
          cx="120"
          cy="120"
          r="96"
          stroke="var(--text-primary)"
          strokeWidth="0.75"
          strokeDasharray="3 5"
        />
        <circle
          cx="120"
          cy="120"
          r="58"
          stroke="var(--accent)"
          strokeWidth="0.75"
        />
        <line
          x1="120"
          y1="8"
          x2="120"
          y2="232"
          stroke="var(--text-primary)"
          strokeWidth="0.6"
        />
        <line
          x1="8"
          y1="120"
          x2="232"
          y2="120"
          stroke="var(--text-primary)"
          strokeWidth="0.6"
        />
      </svg>

      {/* Top Metadata & Skip Control */}
      <div className="relative mx-auto flex w-full max-w-[1220px] items-center justify-between">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
          Field Notes · Edition {new Date().getFullYear()}
        </span>

        <button
          type="button"
          onClick={triggerExit}
          data-cursor-label="SKIP"
          className="pressable border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          Skip intro
        </button>
      </div>

      {/* Centerpiece Staggered Identity Reveal */}
      <div className="relative mx-auto w-full max-w-[1220px]">
        <div className="intro-hairline mb-6 h-px w-full bg-[var(--border)]" />

        <h1 className="font-serif text-[2.75rem] font-normal leading-[1.04] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[4.5rem] lg:text-[5.5rem]">
          <span className="inline-block overflow-hidden align-bottom">
            <span
              className="intro-word"
              style={{ animationDelay: "40ms" }}
            >
              Dathrao
            </span>
          </span>{" "}
          <span className="inline-block overflow-hidden align-bottom">
            <span
              className="intro-word"
              style={{ animationDelay: "140ms" }}
            >
              Busavaly
            </span>
          </span>
        </h1>

        <p className="intro-role mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
          <span>Software Engineer</span>
          <span className="text-[var(--accent)]" aria-hidden="true">
            ·
          </span>
          <span className="text-[var(--text-tertiary)]">Hyderabad, India</span>
        </p>
      </div>

      {/* Bottom Readiness Indicator */}
      <div className="relative mx-auto w-full max-w-[1220px]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em]">
          <span className="text-[var(--text-tertiary)]">{readyLabel}</span>
          <span
            ref={percentRef}
            className="tabular-nums text-[var(--text-primary)]"
          >
            00%
          </span>
        </div>

        <div className="h-[1.5px] w-full overflow-hidden bg-[var(--border)]">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
