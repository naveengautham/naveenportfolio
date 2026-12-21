import type { Education, ExperienceEntry } from "../types/portfolio";
import { sortExperience } from "../lib/content";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { ExperienceCard } from "./ExperienceCard";
import { EducationList } from "./EducationList";
import { Reveal } from "./Reveal";

interface ExperienceTimelineProps {
  id: string;
  number: string;
  entries: ExperienceEntry[];
  heading: string[];
  /** Description after `{{tokens}}` have been replaced. */
  description?: string;
  education: Education[];
  now: Date;
}

/** Career timeline, newest first. Education sits underneath in the same style. */
export function ExperienceTimeline({ id, number, entries, heading, description, education, now }: ExperienceTimelineProps) {
  const sorted = sortExperience(entries);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.experience}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      <ol className="relative ml-1.5 border-l border-rule">
        {sorted.map((entry, index) => (
          <li key={entry.id} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-2.5 size-[9px] rounded-full border ${
                entry.end ? "border-ink-muted bg-ground" : "border-accent bg-accent"
              }`}
            />
            <Reveal>
              <ExperienceCard entry={entry} now={now} defaultExpanded={index === 0 && !entry.end} />
            </Reveal>
          </li>
        ))}
      </ol>

      <EducationList items={education} />
    </section>
  );
}
