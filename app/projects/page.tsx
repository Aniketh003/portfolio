import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Experiments, independent products, and engineering work built by Dathrao Busavaly — including Tripper Dash and Progress OS.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-[1220px] px-5 py-14 sm:px-6 sm:py-24 lg:px-8">
      <header className="fade-in border-b border-[var(--border)] pb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
          Archive
        </p>

        <h1 className="mt-3 font-serif text-[2.375rem] font-normal leading-[1.14] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3rem]">
          Things I&apos;ve built.
        </h1>

        <p className="mt-4 max-w-[60ch] text-[1.03125rem] leading-[1.75] text-[var(--text-secondary)]">
          Independent products, hardware-connected experiments, and software systems born out of wanting tools that fit better than the defaults.
        </p>
      </header>

      <section aria-label="All projects" className="mt-4">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delayMs={idx * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </section>
    </div>
  );
}
