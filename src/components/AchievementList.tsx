import type { Achievement } from "../types/portfolio";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface AchievementListProps {
  id: string;
  number: string;
  heading: string[];
  description: string;
  /** Published achievements with `{{tokens}}` already replaced. */
  items: (Achievement & { text: string })[];
}

export function AchievementList({ id, number, heading, description, items }: AchievementListProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading number={number} title={SECTION_TITLES.achievements} id={`${id}-title`} lines={heading} />
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <p className="max-w-md text-base leading-relaxed text-ink-soft">{description}</p>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.id}>
              <Reveal>
                <div className="flex gap-4 border border-rule p-4">
                  <ArrowRightIcon className="mt-1 shrink-0 text-accent" />
                  <p className="text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
