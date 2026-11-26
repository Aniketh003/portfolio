import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

interface ProjectRowProps {
  project: Project;
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <article className="group border-b border-[var(--border)] py-8 first:pt-2 transition-colors duration-200 hover:border-[var(--text-tertiary)]/50">
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="view"
        className="grid grid-cols-1 items-start gap-6 md:grid-cols-[72px_1fr_196px] md:gap-8"
      >
        <div className="pt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
          {project.date}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h3 className="font-serif text-[1.5rem] font-normal leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)] sm:text-[1.75rem]">
              {project.title}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[var(--text-tertiary)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </div>

          <p className="mt-2.5 line-clamp-2 max-w-[58ch] text-[0.96875rem] leading-[1.65] text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <ul
            aria-label={`${project.title} technologies`}
            className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5"
          >
            {project.tags.slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 group-hover:border-[var(--text-tertiary)]/50 md:block">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={project.coverImage}
              alt={`${project.title} architecture schematic`}
              fill
              sizes="196px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
