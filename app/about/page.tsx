import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dathrao Busavaly — software engineer, independent builder, and curious tinkerer working across full-stack systems, AI products, and automotive technology.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1220px] px-5 py-14 sm:px-6 sm:py-24 lg:px-8">
      <header className="fade-in border-b border-[var(--border)] pb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
          About
        </p>

        <h1 className="mt-4 max-w-4xl font-serif text-[2.25rem] font-normal leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[2.875rem]">
          I&apos;m Dathrao. I like figuring things out, building things from scratch, and occasionally making technology do things it wasn&apos;t originally designed to do.
        </h1>
      </header>

      <div className="divide-y divide-[var(--border)]">
        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                01
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                The Engineer
              </h2>
            </div>
            <div className="max-w-[68ch] space-y-4 text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              <p>
                Professionally, I work as a software engineer at CDK Global in Hyderabad, building enterprise systems for automotive retail. Day to day, that means thinking about the unglamorous mechanics that keep large applications reliable: backend services, APIs, security and access-control boundaries, scheduled reporting workflows, and how store-level and enterprise-level features fit together cleanly.
              </p>
              <p>
                I don&apos;t like treating any layer of the stack as a black box. Moving between frontend architecture, microfrontends, backend services, databases, and cloud infrastructure has taught me that most hard bugs live in the seams between systems — and those seams are usually the most interesting places to work.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                02
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                The Builder
              </h2>
            </div>
            <div className="max-w-[68ch] space-y-4 text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              <p>
                Outside of work, I build tools I want to exist. When the stock companion app for my motorcycle felt restrictive and unreliable, I started building{" "}
                <Link href="/projects/tripper-dash" className="editorial-link">
                  Tripper Dash
                </Link>{" "}
                in Swift and SwiftUI — talking directly to the Royal Enfield TFT display over UDP sockets, projecting H.264 video into its circular dome, and integrating ride telemetry with an offline garage log.
              </p>
              <p>
                When existing productivity tools felt either too bloated or too fragile for tracking long technical roadmaps, I built{" "}
                <Link href="/projects/progress-os" className="editorial-link">
                  Progress OS
                </Link>{" "}
                — a local-first workspace backed by IndexedDB and Zod schemas with optional cloud sync. Both projects started from the same habit: questioning why a tool behaves the way it does, and seeing if I can build a cleaner alternative.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                03
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                The Curious Side
              </h2>
            </div>
            <div className="max-w-[68ch] space-y-4 text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              <p>
                I prefer not to box myself into a single framework or domain. Lately, I spend a lot of time exploring AI engineering, AI-native application patterns, developer tooling, iOS development, and what happens when software meets physical hardware.
              </p>
              <p>
                Whether it is a distributed backend workflow, a local-first web workspace, or a binary UDP packet sent to a motorcycle instrument cluster, the thread connecting everything is curiosity about how systems behave under real constraints — latency, battery life, memory, and human attention.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                04
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Away From the Screen
              </h2>
            </div>
            <div className="max-w-[68ch] space-y-4 text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
              <p>
                When I step away from the keyboard, you&apos;ll usually find me around motorcycles and automotive tech, taking my Royal Enfield Guerrilla 450 out on a ride, or playing volleyball and badminton. I also spend plenty of time discovering new music and wandering down rabbit holes just to see where they lead.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="grid grid-cols-1 gap-6 py-10 md:grid-cols-[260px_1fr] md:gap-12">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                05
              </span>
              <h2 className="mt-2 font-serif text-[1.625rem] font-normal tracking-[-0.015em] text-[var(--text-primary)]">
                Elsewhere
              </h2>
            </div>
            <div className="max-w-[68ch]">
              <p className="text-[1.03125rem] leading-[1.8] text-[var(--text-secondary)]">
                Want to talk engineering, products, or motorcycles? Reach me at{" "}
                <a
                  href={`mailto:${siteConfig.socials.email}`}
                  className="editorial-link"
                >
                  {siteConfig.socials.email}
                </a>
                .
              </p>
              <div className="mt-6">
                <SocialLinks showEmail={false} />
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
