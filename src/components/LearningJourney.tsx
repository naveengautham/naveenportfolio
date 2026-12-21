import type { LearningItem, LearningJourney as LearningJourneyData, LearningStatus } from "../types/portfolio";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { CurrentlyExploring } from "./CurrentlyExploring";
import { Reveal } from "./Reveal";

const STATUS_LABELS: Record<LearningStatus, string> = {
  completed: "Completed",
  "hands-on-practice": "Hands-on Practice",
  "currently-learning": "Currently Learning",
  exploring: "Exploring",
};

/** Text label plus a shape, so status never depends on colour alone. */
function StatusBadge({ status }: { status?: LearningStatus }) {
  if (!status) return null;
  const shape: Record<LearningStatus, string> = {
    completed: "border-accent bg-accent",
    "hands-on-practice": "border-accent bg-accent/40",
    "currently-learning": "border-dashed border-accent bg-transparent",
    exploring: "border-ink-muted bg-transparent",
  };
  return (
    <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs text-ink-muted">
      <span aria-hidden="true" className={`size-2 border ${shape[status]}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}

function LearningList({ title, items }: { title: string; items: LearningItem[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="eyebrow mb-4">{title}</h3>
      <ul className="border-t border-rule">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1 border-b border-rule py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div>
              <p className="text-base text-ink">{item.title}</p>
              {item.description && <p className="mt-1 text-sm text-ink-soft">{item.description}</p>}
            </div>
            <StatusBadge status={item.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}

interface LearningSectionProps {
  id: string;
  number: string;
  data: LearningJourneyData;
}

export function LearningSection({ id, number, data }: LearningSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.learning}
        id={`${id}-title`}
        lines={data.heading}
        description={data.description}
      />
      {data.exploring && <CurrentlyExploring data={data.exploring} />}
      <Reveal>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <LearningList title="Focus areas" items={data.focusAreas} />
          <LearningList title="Activities" items={data.activities} />
        </div>
      </Reveal>
    </section>
  );
}
