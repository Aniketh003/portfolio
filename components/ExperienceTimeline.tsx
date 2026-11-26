import { ArrowUpRight } from "lucide-react";
import type { ExperienceEntry } from "@/data/experience";

interface ExperienceTimelineProps {
  entries: ExperienceEntry[];
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  return (
    <div className="divide-y divide-[var(--border)]">
      {entries.map((entry) => (
        <article
          key={entry.id}
          className="grid grid-cols-1 gap-6 py-8 first:pt-2 last:pb-2 md:grid-cols-[220px_1fr] md:gap-10"
        >
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {entry.period}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
              {entry.location}
            </p>
          </div>

          <div>
            {entry.companyUrl ? (
              <a
                href={entry.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-serif text-[1.625rem] font-normal leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{entry.company}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-tertiary)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <h3 className="font-serif text-[1.625rem] font-normal leading-[1.2] tracking-[-0.015em] text-[var(--text-primary)]">
                {entry.company}
              </h3>
            )}

            <div className="mt-7 space-y-10 border-l border-[var(--border)] pl-6">
              {entry.roles.map((role, index) => (
                <div key={role.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[28px] top-[7px] h-[7px] w-[7px] rounded-full ${
                      index === 0 ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-serif text-[1.3125rem] font-normal leading-[1.25] text-[var(--text-primary)]">
                      {role.title}
                    </h4>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      {role.employmentType} · {role.period}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                    {role.location}
                  </p>

                  <p className="mt-3 max-w-[62ch] text-[0.96875rem] leading-[1.7] text-[var(--text-secondary)]">
                    {role.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {role.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]"
                      >
                        <span
                          className="mt-[10px] h-px w-3 shrink-0 bg-[var(--text-tertiary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {role.skills && role.skills.length > 0 && (
                    <ul
                      aria-label={`${role.title} technologies`}
                      className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5"
                    >
                      {role.skills.map((skill) => (
                        <li
                          key={skill}
                          className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-tertiary)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
