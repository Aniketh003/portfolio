import Link from "next/link";
import { Download } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const isExternalResume = siteConfig.resume.href.startsWith("http");

  return (
    <footer className="mt-24 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          <span>© {year} {siteConfig.name}</span>
          <span className="text-[var(--text-tertiary)]" aria-hidden="true">
            /
          </span>
          <span>{siteConfig.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          <Link
            href="/projects"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            About
          </Link>
          <a
            href={siteConfig.resume.href}
            download={isExternalResume ? undefined : siteConfig.resume.downloadName}
            target={isExternalResume ? "_blank" : undefined}
            rel={isExternalResume ? "noopener noreferrer" : undefined}
            data-cursor-label="DOWNLOAD"
            className="inline-flex items-center gap-1.5 text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
          >
            <Download className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            <span>{siteConfig.resume.shortLabel}</span>
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
