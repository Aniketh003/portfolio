"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Magnetic } from "@/components/Magnetic";
import {
  GrandFinaleScene,
  type GrandFinaleSceneHandle,
  type SculptureState,
} from "@/components/GrandFinaleScene";

function StaggeredWord({
  text,
  startIndex,
  accentLastDot = false,
}: {
  text: string;
  startIndex: number;
  accentLastDot?: boolean;
}) {
  return (
    <span className="inline-block whitespace-nowrap">
      {text.split("").map((char, idx) => {
        const isLastDot = accentLastDot && char === "." && idx === text.length - 1;
        return (
          <span
            key={`${char}-${idx}`}
            className="inline-block overflow-hidden pb-[0.06em] align-bottom"
          >
            <span
              className={`finale-char ${isLastDot ? "text-[var(--accent)]" : ""}`}
              style={{ transitionDelay: `${(startIndex + idx) * 28}ms` }}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const isExternalResume = siteConfig.resume.href.startsWith("http");

  const spacerRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const sceneLayerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const sceneHandleRef = useRef<GrandFinaleSceneHandle | null>(null);

  const [footerHeight, setFooterHeight] = useState(0);
  const [isFixed, setIsFixed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [sculpture, setSculpture] = useState<SculptureState>({
    formIndex: 0,
    formName: "Geodesic Core",
    discoveredCount: 1,
    overdrive: false,
  });

  const handleStateChange = useCallback((next: SculptureState) => {
    setSculpture(next);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const updateLayout = () => {
      const measuredHeight = footer.getBoundingClientRect().height;
      setFooterHeight(measuredHeight);
      setIsFixed(
        measuredHeight > 0 && measuredHeight <= window.innerHeight - 16
      );
    };

    updateLayout();

    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(footer);
    window.addEventListener("resize", updateLayout, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    const sceneLayer = sceneLayerRef.current;
    const footer = footerRef.current;
    if (!content || !sceneLayer || !footer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !isFixed || footerHeight <= 0) {
      content.style.opacity = "1";
      content.style.transform = "translate3d(0, 0, 0)";
      sceneLayer.style.opacity = "1";
      sceneLayer.style.transform = "scale(1) translate3d(0, 0, 0)";

      if (prefersReducedMotion) {
        const id = window.requestAnimationFrame(() => setRevealed(true));
        return () => window.cancelAnimationFrame(id);
      }

      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setRevealed(true);
            io.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      io.observe(footer);
      return () => io.disconnect();
    }

    const updateReveal = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        content.style.opacity = "1";
        content.style.transform = "translate3d(0, 0, 0)";
        sceneLayer.style.opacity = "1";
        sceneLayer.style.transform = "scale(1) translate3d(0, 0, 0)";
        setRevealed(true);
        return;
      }

      const distanceFromBottom = Math.max(0, maxScroll - window.scrollY);
      const progress = Math.min(
        1,
        Math.max(0, 1 - distanceFromBottom / footerHeight)
      );

      const contentOpacity = 0.25 + 0.75 * progress;
      const contentY = (1 - progress) * 26;
      const sceneScale = 0.93 + 0.07 * progress;
      const sceneY = (1 - progress) * 28;
      const sceneOpacity = 0.35 + 0.65 * progress;

      content.style.opacity = contentOpacity.toFixed(3);
      content.style.transform = `translate3d(0, ${contentY.toFixed(1)}px, 0)`;
      sceneLayer.style.opacity = sceneOpacity.toFixed(3);
      sceneLayer.style.transform = `scale(${sceneScale.toFixed(4)}) translate3d(0, ${sceneY.toFixed(1)}px, 0)`;

      if (progress > 0.22) {
        setRevealed(true);
      }
    };

    updateReveal();
    window.addEventListener("scroll", updateReveal, { passive: true });
    return () => window.removeEventListener("scroll", updateReveal);
  }, [isFixed, footerHeight]);

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={spacerRef}
      className="relative z-0"
      style={
        isFixed && footerHeight > 0 ? { height: `${footerHeight}px` } : undefined
      }
    >
      <footer
        ref={footerRef}
        className={`overflow-hidden border-t border-[var(--border)] bg-[var(--footer-bg)] text-[var(--text-primary)] ${
          isFixed ? "fixed inset-x-0 bottom-0 z-0" : "relative z-0"
        }`}
      >
        {/* Immersive 3D Interactive Backdrop */}
        <div
          ref={sceneLayerRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <GrandFinaleScene
            ref={sceneHandleRef}
            onStateChange={handleStateChange}
          />
        </div>

        {/* Vignette legibility wash behind foreground typography on left/bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 24% 56%, var(--footer-bg) 0%, transparent 66%)",
            opacity: 0.78,
          }}
        />

        {/* Composed Foreground Layer (pointers pass through open stage to 3D canvas) */}
        <div
          ref={contentRef}
          className="pointer-events-none relative z-10 mx-auto flex min-h-[78vh] max-h-[860px] w-full max-w-[1220px] flex-col justify-between px-5 pb-8 pt-12 will-change-transform sm:min-h-[84vh] sm:px-6 sm:pb-10 sm:pt-16 lg:px-8"
        >
          {/* Top Subtle Sculpture State & Interaction Prompt */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => sceneHandleRef.current?.morphNext()}
              aria-label={`Current sculpture form: ${sculpture.formName}. Click to morph form.`}
              className="pressable pointer-events-auto inline-flex items-center gap-2.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  sculpture.overdrive
                    ? "scale-125 bg-[var(--accent)]"
                    : "bg-[var(--accent)]/80"
                }`}
                aria-hidden="true"
              />
              <span>
                {sculpture.overdrive
                  ? `${sculpture.formName} · Overdrive`
                  : sculpture.discoveredCount === 3
                    ? `${sculpture.formName} · All 3 forms unlocked`
                    : sculpture.formName}
              </span>
            </button>

            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]/80 sm:inline">
              Drag to spin · Click or Space to morph
            </span>
          </div>

          {/* Monumental Display Headline & Direct Contact */}
          <div className="my-auto py-8 sm:py-10">
            <h2
              data-revealed={revealed ? "true" : "false"}
              aria-label="Still building."
              className="finale-headline font-serif text-[clamp(3.35rem,13.5vw,9.25rem)] font-normal uppercase leading-[0.88] tracking-[-0.035em] text-[var(--text-primary)]"
            >
              <span className="block">
                <StaggeredWord text="STILL" startIndex={0} />
              </span>
              <span className="block italic">
                <StaggeredWord
                  text="BUILDING."
                  startIndex={5}
                  accentLastDot
                />
              </span>
            </h2>

            <div className="mt-7 max-w-[46ch] sm:mt-9">
              <p className="text-[1rem] leading-[1.7] text-[var(--text-secondary)] sm:text-[1.0625rem]">
                Software, systems, and side experiments from Hyderabad — always open to ambitious ideas and engineering problems.
              </p>

              <div className="mt-5">
                <Magnetic maxOffset={5}>
                  <a
                    href={`mailto:${siteConfig.socials.email}`}
                    data-cursor-label="SEND"
                    className="pressable pointer-events-auto group inline-flex items-center gap-2.5 py-2 font-serif text-[1.375rem] italic tracking-[-0.01em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-[1.6875rem]"
                  >
                    <span className="editorial-link">{siteConfig.socials.email}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Bottom Colophon & Navigation */}
          <div className="flex flex-col items-start justify-between gap-5 border-t border-[var(--border)]/75 pt-6 sm:flex-row sm:items-center sm:pr-16 xl:pr-14 2xl:pr-0">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
              © {year} {siteConfig.name}
            </span>

            <nav
              aria-label="Footer navigation"
              className="pointer-events-auto flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-secondary)]"
            >
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                GitHub
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 transition-colors hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.resume.href}
                download={isExternalResume ? undefined : siteConfig.resume.downloadName}
                target={isExternalResume ? "_blank" : undefined}
                rel={isExternalResume ? "noopener noreferrer" : undefined}
                data-cursor-label="DOWNLOAD"
                className="inline-flex items-center gap-1.5 py-1.5 text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{siteConfig.resume.shortLabel}</span>
              </a>
              <button
                type="button"
                onClick={handleBackToTop}
                data-cursor-label="TOP ↑"
                className="pressable group inline-flex items-center gap-1.5 py-1.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>Back to top</span>
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
