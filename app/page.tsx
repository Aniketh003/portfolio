import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getFeaturedProjects } from "@/lib/projects";
import { experienceData } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { interestsData } from "@/data/interests";
import { PolaroidCard } from "@/components/PolaroidCard";
import { SocialLinks } from "@/components/SocialLinks";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectRow } from "@/components/ProjectRow";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillGroup } from "@/components/SkillGroup";
import { InterestVignette } from "@/components/InterestVignette";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
      {/* Section 01 — Hero */}
      <section className="fade-in pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              Curious by default · Builder by choice · Engineer by profession
            </p>

            <h1 className="font-serif text-[2.375rem] font-normal leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[3.25rem]">
              Building things at the intersection of software, systems &amp; curiosity.
            </h1>

            <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-[1.7] text-[var(--text-secondary)]">
              I&apos;m Aniketh, a Software Engineer at{" "}
              <a
                href="https://cdkglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                CDK Global
              </a>
              . I build full-stack products, backend systems, and AI-powered applications.
            </p>

            <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-[1.7] text-[var(--text-secondary)]">
              Explore my{" "}
              <Link href="/projects" className="editorial-link">
                Projects
              </Link>
              , learn more{" "}
              <Link href="/about" className="editorial-link">
                About
              </Link>{" "}
              me, or find me on{" "}
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link"
              >
                GitHub
              </a>
              .
            </p>

            <div className="mt-7">
              <SocialLinks showResume />
            </div>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <PolaroidCard />
          </div>
        </div>
      </section>

      {/* Section 02 — Selected Projects */}
      <section id="projects" className="py-12 sm:py-16">
        <SectionHeading
          index="01 / Selected Projects"
          title="Things I've built."
          description="A collection of experiments, ideas, and products I've brought to life."
          actionLabel="View all projects"
          actionHref="/projects"
        />

        <div>
          {featuredProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Section 03 — Experience */}
      <section id="experience" className="scroll-mt-20 py-12 sm:py-16">
        <SectionHeading
          index="02 / Experience"
          title="Where I've been building."
        />

        <ExperienceTimeline entries={experienceData} />
      </section>

      {/* Section 04 — Technical Interests */}
      <section id="skills" className="py-12 sm:py-16">
        <SectionHeading
          index="03 / Technical Interests"
          title="What I work with."
          description="Technologies and domains I spend time in across product engineering, systems, and experiments."
        />

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillGroup key={group.category} group={group} />
          ))}
        </div>
      </section>

      {/* Section 05 — Beyond the Code */}
      <section id="beyond" className="py-12 sm:py-16">
        <SectionHeading
          index="04 / Beyond the Code"
          title="Life outside the terminal."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          {interestsData.map((interest) => (
            <article
              key={interest.id}
              className="flex flex-col border-t border-[var(--border)] pt-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                  {interest.label}
                </span>
                <InterestVignette id={interest.id} />
              </div>

              <h3 className="font-serif text-[1.375rem] font-normal leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                {interest.title}
              </h3>

              <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[var(--text-secondary)]">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 06 — Contact */}
      <section id="contact" className="border-t border-[var(--border)] py-14 sm:py-16">
        <div className="max-w-2xl">
          <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
            05 / Contact
          </span>

          <h2 className="font-serif text-[2rem] font-normal leading-[1.18] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[2.625rem]">
            Have something interesting in mind?
          </h2>

          <p className="mt-4 max-w-[54ch] text-[1.03125rem] leading-[1.75] text-[var(--text-secondary)]">
            I&apos;m always interested in interesting ideas, engineering challenges, and opportunities to build something meaningful.
          </p>

          <div className="mt-8">
            <a
              href={`mailto:${siteConfig.socials.email}`}
              data-cursor-label="SEND"
              className="group inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Send an email</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
