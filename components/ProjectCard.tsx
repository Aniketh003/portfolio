import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group border-b border-[var(--border)] py-10 first:pt-4">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
            <span>{project.date}</span>
            {project.featured && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--accent)]">Featured</span>
              </>
            )}
          </div>

          <h2 className="mt-3 font-serif text-[1.875rem] font-normal leading-[1.18] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[2.125rem]">
            <Link
              href={`/projects/${project.slug}`}
              data-cursor="view"
              className="transition-colors duration-150 hover:text-[var(--accent)]"
            >
              {project.title}
            </Link>
          </h2>

          <p className="mt-2 font-serif text-[1.0625rem] italic leading-[1.5] text-[var(--text-secondary)]">
            {project.tagline}
          </p>

          <p className="mt-4 text-[0.96875rem] leading-[1.7] text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <ul
            aria-label={`${project.title} technologies`}
            className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              <span>Read case study</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Source</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>Live deployment</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <Reveal variant="clip">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="view"
            className="block overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--text-tertiary)]/50"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={project.coverImage}
                alt={`${project.title} system schematic`}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
