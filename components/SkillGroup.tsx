import type { SkillGroupData } from "@/data/skills";
import { TechIcon } from "@/components/TechIcon";

interface SkillGroupProps {
  group: SkillGroupData;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div className="border-t border-[var(--border)] pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-primary)]">
          {group.category}
        </h3>
        <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
          {String(group.items.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item.name}
            className="inline-flex cursor-default items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[0.8125rem] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
          >
            <TechIcon icon={item.icon} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
