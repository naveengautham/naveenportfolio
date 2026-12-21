import { useId } from "react";
import type { EngineeringPhilosophy as PhilosophyData } from "../types/portfolio";
import { Reveal } from "./Reveal";

/** Four principles in a quiet row. Gold numerals; hover or focus draws a gold line across the top. */
export function EngineeringPhilosophy({ data }: { data: PhilosophyData }) {
  const headingId = useId();
  if (data.principles.length === 0) return null;

  const words = data.heading.split(" ");
  const lead = words.slice(0, -1).join(" ");
  const emphasis = words[words.length - 1];

  return (
    <div className="mt-24 md:mt-36" role="group" aria-labelledby={headingId}>
      <Reveal>
        <h3 id={headingId} className="mb-12 max-w-3xl font-display text-3xl font-light leading-tight md:mb-16 md:text-5xl">
          {lead} <em className="text-ink-soft">{emphasis}</em>
        </h3>
      </Reveal>
      <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {data.principles.map((principle, index) => (
          <li key={principle.id}>
            <Reveal delay={index * 90}>
              <div className="principle h-full">
                <span aria-hidden="true" className="numeral mb-5 font-display text-5xl font-light italic text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4 className="mb-3 font-display text-2xl font-light">{principle.title}</h4>
                <p className="text-sm leading-relaxed text-ink-soft md:text-base">{principle.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
