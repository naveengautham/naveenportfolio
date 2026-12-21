import { useId, useState } from "react";
import type { ExperienceEntry } from "../types/portfolio";
import { formatDuration, formatYearMonth } from "../lib/dates";
import { experienceMonths } from "../lib/content";
import { resolveCompanyLogo } from "../lib/assets";
import { TagList } from "./Tag";
import { ChevronDownIcon } from "./Icons";

interface ExperienceCardProps {
  entry: ExperienceEntry;
  now: Date;
  /** Open the responsibilities list initially. */
  defaultExpanded?: boolean;
}

export function ExperienceCard({ entry, now, defaultExpanded = false }: ExperienceCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const panelId = useId();
  const isCurrent = !entry.end;
  const duration = formatDuration(experienceMonths(entry, now));
  const logo = resolveCompanyLogo(entry.id);
  const responsibilities = entry.responsibilities ?? [];

  const meta = [entry.employmentType, entry.industry, entry.location].filter(Boolean);

  return (
    <article className="relative">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="flex items-start gap-4">
          {logo && (
            <img
              src={logo}
              alt={`${entry.company} logo`}
              loading="lazy"
              decoding="async"
              className="mt-1 size-10 object-contain"
            />
          )}
          <div>
            <h3 className="font-display text-2xl font-light md:text-3xl">{entry.company}</h3>
            <p className="mt-1 text-base text-accent">{entry.designation}</p>
          </div>
        </div>
        {isCurrent && (
          <p className="inline-flex items-center gap-2 border border-accent/50 px-2.5 py-1 font-mono text-xs text-accent">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Current
          </p>
        )}
      </div>

      <p className="mt-3 font-mono text-xs text-ink-soft">
        <time dateTime={entry.start}>{formatYearMonth(entry.start)}</time>
        {" – "}
        {entry.end ? <time dateTime={entry.end}>{formatYearMonth(entry.end)}</time> : "Present"}
        {duration && <span className="text-ink-muted"> · {duration}</span>}
      </p>
      {meta.length > 0 && <p className="mt-1 font-mono text-xs text-ink-muted">{meta.join(" · ")}</p>}

      {entry.description && (
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-soft md:text-base">
          {entry.description}
        </p>
      )}

      {responsibilities.length > 0 && (
        <div className="mt-5">
          <button
            type="button"
            className="text-link"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? "Hide" : "Show"} responsibilities ({responsibilities.length})
            <ChevronDownIcon className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
          </button>
          <div id={panelId} hidden={!expanded}>
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {responsibilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {entry.technologies && entry.technologies.length > 0 && (
        <div className="mt-6">
          <TagList items={entry.technologies} label={`Technologies used at ${entry.company}`} />
        </div>
      )}
    </article>
  );
}
