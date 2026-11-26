import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  href?: string;
  label?: string;
}

export function BackButton({
  href = "/projects",
  label = "Back to projects",
}: BackButtonProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
    >
      <ArrowLeft
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <span>{label}</span>
    </Link>
  );
}
