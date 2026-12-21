import type { ResolvedAction, ResolvedCard } from "../lib/cta";
import { ArrowRightIcon, DownloadIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface VisitorCtasProps {
  cards: ResolvedCard[];
  /** Called when "Discuss a Project" is chosen, so the contact form can preselect the enquiry type. */
  onDiscuss: (enquiryType: string | undefined) => void;
}

/** Two cards that send each kind of visitor to the right place. Shown above the contact section. */
export function VisitorCtas({ cards, onDiscuss }: VisitorCtasProps) {
  if (cards.length === 0) return null;

  const render = (action: ResolvedAction) => (
    <a
      key={action.key}
      href={action.href}
      download={action.download ? "" : undefined}
      onClick={action.kind === "discuss" ? () => onDiscuss(action.enquiryType) : undefined}
      className={`btn btn-small ${action.primary ? "btn-primary" : "btn-quiet"}`}
    >
      {action.label}
      {action.download ? <DownloadIcon /> : <ArrowRightIcon />}
    </a>
  );

  return (
    <section aria-label="Where to go next" className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <ul className="grid gap-6 lg:grid-cols-2">
        {cards.map((card, index) => (
          <li key={card.id}>
            <Reveal delay={index * 100} className="h-full">
              <div className="card-hover flex h-full flex-col border border-rule p-7 md:p-10">
                <h2 className="font-display text-3xl font-light leading-tight md:text-4xl">{card.heading}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">{card.description}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">{card.actions.map(render)}</div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
