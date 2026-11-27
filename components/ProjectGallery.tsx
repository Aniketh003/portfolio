"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectGalleryItem } from "@/lib/projects";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
  projectTitle: string;
}

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function ProjectGallery({ items, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = items.length;
  const safeIndex = activeIndex < count ? activeIndex : 0;
  const activeItem = items[safeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft" && count > 1) {
        goPrev();
      } else if (event.key === "ArrowRight" && count > 1) {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, count, goPrev, goNext, closeLightbox]);

  if (!activeItem) {
    return null;
  }

  const thumbGridCols =
    count <= 3
      ? "grid-cols-2 sm:grid-cols-3"
      : count === 4
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

  return (
    <div className="min-w-0">
      {/* Main Featured Frame */}
      <figure>
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          data-cursor-label="ZOOM"
          aria-label={`Inspect ${activeItem.alt} in full screen`}
          className="group relative block aspect-[16/9] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)] text-left transition-colors duration-200 hover:border-[var(--text-tertiary)]/60"
        >
          <Image
            src={activeItem.src}
            alt={activeItem.alt}
            fill
            sizes="(max-width: 1220px) 100vw, 900px"
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-primary)] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 className="h-3 w-3" strokeWidth={1.6} />
            <span>Expand</span>
          </span>
        </button>

        {/* Caption & Controls Bar */}
        <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <figcaption className="font-serif text-[0.9375rem] italic leading-[1.55] text-[var(--text-secondary)]">
            {activeItem.caption}
          </figcaption>

          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)] tabular-nums">
              {formatIndex(safeIndex)} / {formatIndex(count - 1)}
            </span>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  data-cursor-label="PREV"
                  aria-label="Previous screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  data-cursor-label="NEXT"
                  aria-label="Next screenshot"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              data-cursor-label="ZOOM"
              aria-label="Open full-screen lightbox"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </figure>

      {/* Thumbnail Strip */}
      {count > 1 && (
        <div
          role="tablist"
          aria-label={`${projectTitle} screenshots`}
          className={`mt-5 grid gap-3 ${thumbGridCols}`}
        >
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show screenshot ${idx + 1}: ${item.alt}`}
                onClick={() => setActiveIndex(idx)}
                data-cursor="view"
                className={`group relative aspect-[16/9] w-full overflow-hidden border bg-[var(--surface)] transition-all duration-200 ${
                  isActive
                    ? "border-[var(--accent)] opacity-100"
                    : "border-[var(--border)] opacity-60 hover:border-[var(--text-tertiary)] hover:opacity-95"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 200px"
                  className="object-contain"
                />
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-1.5 px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.12em] backdrop-blur-sm ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--cursor-ink)]"
                      : "bg-[var(--bg)]/80 text-[var(--text-secondary)]"
                  }`}
                >
                  {formatIndex(idx)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image gallery`}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-[var(--bg)]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
              <span className="text-[var(--text-primary)]">{projectTitle}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">
                {formatIndex(safeIndex)} of {formatIndex(count - 1)}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              data-cursor-label="CLOSE"
              aria-label="Close gallery"
              className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Center Image */}
          <div
            className="mx-auto my-4 flex w-full max-w-[1280px] flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            className="mx-auto flex w-full max-w-[1280px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-serif text-[0.9375rem] italic leading-[1.55] text-[var(--text-secondary)]">
              {activeItem.caption}
            </p>

            {count > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  data-cursor-label="PREV"
                  aria-label="Previous screenshot"
                  className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  data-cursor-label="NEXT"
                  aria-label="Next screenshot"
                  className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
