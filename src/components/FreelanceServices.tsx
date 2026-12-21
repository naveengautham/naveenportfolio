import type { Services } from "../types/portfolio";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface FreelanceServicesProps {
  id: string;
  number: string;
  data: Services;
  /** Called when the call-to-action is used, so the contact form can preselect an enquiry type. */
  onDiscuss?: () => void;
}

export function FreelanceServices({ id, number, data, onDiscuss }: FreelanceServicesProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionHeading number={number} title={SECTION_TITLES.services} id={`${id}-title`} lines={data.heading} />

      <ol className="grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((service, index) => (
          <li key={service.id} className="border-b border-r border-rule">
            <Reveal className="h-full">
              <article className="card-hover h-full border border-transparent p-6 md:p-8">
                <p className="mb-4 font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="font-display text-xl font-light md:text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{service.description}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <a href="#contact" onClick={onDiscuss} className="btn btn-primary">
          {data.ctaLabel}
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}
