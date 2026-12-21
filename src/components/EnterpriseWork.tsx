import type { EnterpriseWorkItem } from "../types/portfolio";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { TagList } from "./Tag";
import { Reveal } from "./Reveal";

interface EnterpriseWorkProps {
  id: string;
  number: string;
  heading: string[];
  description: string;
  items: EnterpriseWorkItem[];
}

/**
 * Numbered rows with a hover highlight (the original "Selected Work" style).
 * Text only: no client screenshots or logos are shown for enterprise work.
 */
export function EnterpriseWork({ id, number, heading, description, items }: EnterpriseWorkProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.work}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      <ol className="border-b border-rule">
        {items.map((item, index) => (
          <li key={item.id} className="border-t border-rule">
            <Reveal>
              <article className="grid gap-4 py-8 transition-colors duration-300 hover:bg-ground-raised focus-within:bg-ground-raised md:grid-cols-12 md:gap-8 md:px-4 md:py-10">
                <p className="font-mono text-xs text-accent md:col-span-1 md:pt-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-2xl font-light md:col-span-4 md:text-3xl">{item.title}</h3>
                <div className="md:col-span-7">
                  <p className="text-sm leading-relaxed text-ink-soft md:text-base">{item.description}</p>
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-5">
                      <TagList items={item.tags} label={`Topics for ${item.title}`} />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
