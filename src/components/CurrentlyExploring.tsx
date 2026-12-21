import { useId } from "react";
import type { CurrentlyExploring as ExploringData } from "../types/portfolio";
import { Reveal } from "./Reveal";

/** Learning and exploration areas. No ratings, and an explicit note that these are not claims of expertise. */
export function CurrentlyExploring({ data }: { data: ExploringData }) {
  const headingId = useId();
  if (data.items.length === 0) return null;

  return (
    <div className="mb-20 md:mb-28" role="group" aria-labelledby={headingId}>
      <Reveal>
        <h3 id={headingId} className="font-display text-3xl font-light md:text-4xl">
          <em className="text-ink-soft">{data.heading}</em>
        </h3>
        {data.note && <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">{data.note}</p>}
      </Reveal>

      <ul className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item, index) => (
          <li key={item.title} className="bg-ground">
            <Reveal delay={(index % 4) * 70} className="h-full">
              <div className="card-hover h-full border border-transparent p-6">
                <span
                  aria-hidden="true"
                  className="mb-5 block size-2 border border-dashed border-accent"
                />
                <p className="font-display text-xl font-light leading-snug">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
