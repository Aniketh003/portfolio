import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  index?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  index,
  title,
  description,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-xl">
        {index && (
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
            {index}
          </span>
        )}
        <h2 className="font-serif text-[1.75rem] font-normal leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[2.125rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-[0.96875rem] leading-[1.65] text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="group inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <span>{actionLabel}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
