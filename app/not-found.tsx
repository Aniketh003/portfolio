import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1220px] px-5 py-24 sm:px-6 sm:py-36 lg:px-8">
      <div className="max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
          404 / Not Found
        </p>
        <h1 className="mt-3 font-serif text-[2.25rem] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[2.75rem]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-[1rem] leading-[1.7] text-[var(--text-secondary)]">
          The link may have moved or the URL was mistyped.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span>Return home</span>
        </Link>
      </div>
    </div>
  );
}
