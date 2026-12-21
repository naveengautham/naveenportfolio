import { useMemo, useState } from "react";
import type { SkillGroup, SkillLevel } from "../types/portfolio";
import {
  availableLevels,
  filterSkillGroups,
  SKILL_LEVEL_LABELS,
  type SkillFilter,
} from "../lib/skills";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { FilterBar } from "./FilterBar";
import { Reveal } from "./Reveal";

/** Shape plus text, so the level never depends on colour alone. */
function LevelMarker({ level }: { level: SkillLevel }) {
  const shape: Record<SkillLevel, string> = {
    professional: "border-accent bg-accent",
    "hands-on": "border-accent bg-transparent",
    learning: "border-dashed border-accent bg-transparent",
    foundational: "border-ink-muted bg-transparent",
  };
  return <span aria-hidden="true" className={`size-2 shrink-0 border ${shape[level]}`} />;
}

interface SkillsSectionProps {
  id: string;
  number: string;
  heading: string[];
  description: string;
  groups: SkillGroup[];
}

export function SkillsSection({ id, number, heading, description, groups }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const levels = useMemo(() => availableLevels(groups), [groups]);
  const visibleGroups = filterSkillGroups(groups, filter);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.skills}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      {levels.length > 0 && (
        <>
          <FilterBar<SkillFilter>
            label="Filter skills by how I have used them"
            options={[
              { value: "all", label: "All skills" },
              ...levels.map((level) => ({ value: level, label: SKILL_LEVEL_LABELS[level] })),
            ]}
            selected={filter}
            onChange={setFilter}
          />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
            {levels.map((level) => (
              <li key={level} className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                <LevelMarker level={level} />
                {SKILL_LEVEL_LABELS[level]}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {visibleGroups.map((group) => (
          <Reveal key={group.id}>
            <section aria-labelledby={`${id}-${group.id}`} className="border-t border-rule pt-5">
              <h3 id={`${id}-${group.id}`} className="mb-4 font-display text-xl font-light md:text-2xl">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 border border-rule px-2.5 py-1.5 font-mono text-xs text-ink-soft"
                  >
                    {skill.level && <LevelMarker level={skill.level} />}
                    {skill.name}
                    {skill.level && <span className="sr-only"> ({SKILL_LEVEL_LABELS[skill.level]})</span>}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
