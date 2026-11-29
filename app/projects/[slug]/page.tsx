import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  getAllProjects,
  getNextProject,
  getProjectBySlug,
} from "@/lib/projects";
import { BackButton } from "@/components/BackButton";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Dathrao Busavaly`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.coverImage,
          width: 1600,
          height: 900,
          alt: project.coverCaption,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Dathrao Busavaly`,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article className="mx-auto max-w-[1220px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="fade-in">
        <BackButton href="/projects" label="Back to projects" />

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
          <span>{project.date}</span>
          <span aria-hidden="true">/</span>
          <span>{project.tags.join(" · ")}</span>
        </div>

        <h1 className="mt-4 font-serif text-[2.5rem] font-normal leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.375rem]">
          {project.title}
        </h1>

        <p className="mt-4 font-serif text-[1.25rem] italic leading-[1.45] text-[var(--text-secondary)] sm:text-[1.4375rem]">
          {project.tagline}
        </p>

        <p className="mt-4 text-[1.03125rem] leading-[1.75] text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-6">
          <Magnetic>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="OPEN ↗"
              className="pressable inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </Magnetic>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              <span>Live demo</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      {/* Large Showcase Visual */}
      <Reveal variant="clip">
        <figure data-cursor="view" className="mt-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <Image
              src={project.coverImage}
              alt={project.coverCaption}
              fill
              priority
              sizes="(max-width: 1220px) 100vw, 1220px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 font-serif text-[0.9375rem] italic text-[var(--text-secondary)]">
            {project.coverCaption}
          </figcaption>
        </figure>
      </Reveal>

      {/* Case Study Long-Form Body (Full-width aligned 2-column grid) */}
      <div className="mt-14 divide-y divide-[var(--border)] border-t border-[var(--border)]">
        {/* 01 / The Problem */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                01
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                The Problem
              </h2>
            </div>
            <p className="text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              {project.problem}
            </p>
          </section>
        </Reveal>

        {/* 02 / The Idea */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                02
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                The Idea
              </h2>
            </div>
            <p className="text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              {project.overview}
            </p>
          </section>
        </Reveal>

        {/* 03 / How It Was Built & Technical Architecture */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                03
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Technical Architecture
              </h2>
            </div>
            <div className="min-w-0">
              <p className="text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
                {project.architecture.summary}
              </p>

              <ProjectDiagram slug={project.slug} />

              <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {project.architecture.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[240px_1fr] sm:gap-6"
                  >
                    <h3 className="font-mono text-[12px] font-medium tracking-[0.02em] text-[var(--text-primary)]">
                      {layer.name}
                    </h3>
                    <p className="text-[0.96875rem] leading-[1.7] text-[var(--text-secondary)]">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 04 / Key Features */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                04
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Key Features
              </h2>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {project.features.map((feature) => (
                <div key={feature.title} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[1.3125rem] font-normal text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                    {feature.status !== "implemented" && (
                      <span className="border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {feature.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-[0.96875rem] leading-[1.75] text-[var(--text-secondary)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 05 / Technical Decisions */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                05
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Technical Decisions
              </h2>
            </div>

            <div className="space-y-8">
              {project.technicalDecisions.map((item) => (
                <div
                  key={item.decision}
                  className="border-l border-[var(--border)] pl-5"
                >
                  <h3 className="font-serif text-[1.25rem] font-normal text-[var(--text-primary)]">
                    {item.decision}
                  </h3>
                  <p className="mt-2 text-[0.96875rem] leading-[1.7] text-[var(--text-secondary)]">
                    {item.rationale}
                  </p>
                  <p className="mt-2 font-mono text-[11.5px] leading-[1.6] text-[var(--text-tertiary)]">
                    Tradeoff: {item.tradeoff}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 06 / Highlights */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                06
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Highlights
              </h2>
            </div>

            <ul className="space-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[0.96875rem] leading-[1.7] text-[var(--text-secondary)]"
                >
                  <span
                    className="mt-[11px] h-px w-3 shrink-0 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Interactive Image Gallery when real screenshots exist */}
        {project.gallery.length > 0 && (
          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                  07
                </span>
                <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                  Gallery
                </h2>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                  {project.gallery.length}{" "}
                  {project.gallery.length === 1 ? "capture" : "captures"}
                </p>
              </div>

              <ProjectGallery
                items={project.gallery}
                projectTitle={project.title}
              />
            </section>
          </Reveal>
        )}

        {/* What I Learned */}
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                {project.gallery.length > 0 ? "08" : "07"}
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                What I Learned
              </h2>
            </div>

            <p className="text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              {project.learnings}
            </p>
          </section>
        </Reveal>
      </div>

      {/* Next Project Navigation */}
      {nextProject && (
        <Reveal>
          <nav
            aria-label="Next project"
            className="mt-10 border-t border-[var(--border)] pt-10"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              Next Project
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-3 flex items-center justify-between gap-4 py-2"
            >
              <div>
                <h3 className="font-serif text-[1.75rem] font-normal text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-[2.125rem]">
                  {nextProject.title}
                </h3>
                <p className="mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                  {nextProject.tagline}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[var(--text-tertiary)] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--accent)]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </nav>
        </Reveal>
      )}
    </article>
  );
}
