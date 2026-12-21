import { useRef } from "react";
import type { Education, EvolutionMilestone, ExperienceEntry } from "../types/portfolio";
import { buildTimeline } from "../lib/timeline";
import type { LinkTargets } from "../lib/richText";
import { SECTION_TITLES } from "../lib/sections";
import { useActiveItem } from "../hooks/useActiveItem";
import { useScrollProgressVar } from "../hooks/useScrollEffects";
import { SectionHeading } from "./SectionHeading";
import { ExperienceCard } from "./ExperienceCard";
import { EducationList } from "./EducationList";
import { RichText } from "./RichText";
import { Reveal } from "./Reveal";

interface ExperienceTimelineProps {
  id: string;
  number: string;
  entries: ExperienceEntry[];
  milestones: EvolutionMilestone[];
  heading: string[];
  /** Description after `{{tokens}}` have been replaced. */
  description?: string;
  education: Education[];
  targets: LinkTargets;
  now: Date;
}

/**
 * One vertical timeline for the whole career, newest first: milestones (degree, joining a
 * company, certifications, projects, what is next) with the matching employment card under
 * each company milestone. A gold line fills as you scroll and the milestone at the middle of
 * the screen is highlighted. Without scrolling effects the full timeline is still readable.
 */
export function ExperienceTimeline({
  id,
  number,
  entries,
  milestones,
  heading,
  description,
  education,
  targets,
  now,
}: ExperienceTimelineProps) {
  const items = buildTimeline(entries, milestones);
  const listRef = useRef<HTMLOListElement>(null);
  useScrollProgressVar(listRef);
  const active = useActiveItem(listRef, items.length);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.experience}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      <ol ref={listRef} className="relative ml-1.5">
        {/* Line: grey track with a gold fill that grows as the page scrolls */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-rule" />
        <span aria-hidden="true" className="timeline-fill absolute bottom-0 left-0 top-0 w-px bg-accent" />

        {items.map((item) => {
          const isActive = active === item.id;
          const isNext = item.year.toLowerCase() === "next";
          return (
            <li
              key={item.id}
              data-id={item.id}
              className={`relative pb-12 pl-8 last:pb-0 md:pl-14 ${item.entry ? "md:pb-20" : "md:pb-14"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-3 size-[9px] rounded-full border bg-ground transition-all duration-300 ${
                  isActive
                    ? "scale-150 border-accent bg-accent"
                    : isNext
                      ? "border-dashed border-accent"
                      : "border-ink-muted"
                }`}
              />
              <Reveal>
                <div className="grid gap-x-10 gap-y-3 md:grid-cols-12">
                  <p
                    className={`font-display text-3xl font-light italic transition-colors duration-300 md:col-span-2 md:text-4xl ${
                      isActive || isNext ? "text-accent" : "text-ink-soft"
                    }`}
                  >
                    {item.year}
                  </p>
                  <div className="md:col-span-10">
                    {item.text && (
                      <p
                        className={`max-w-2xl text-base leading-relaxed transition-colors duration-300 md:text-lg ${
                          isActive ? "text-ink" : "text-ink-soft"
                        }`}
                      >
                        <RichText text={item.text} targets={targets} />
                      </p>
                    )}
                    {item.entry && (
                      <div className={item.text ? "mt-8 border-t border-rule pt-8" : ""}>
                        <ExperienceCard entry={item.entry} now={now} defaultExpanded={!item.entry.end} />
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <EducationList items={education} />
    </section>
  );
}
