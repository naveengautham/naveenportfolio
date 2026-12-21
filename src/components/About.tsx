import type { PersonalInformation, ProfessionalSummary } from "../types/portfolio";
import type { Stat } from "../lib/content";
import { resolveBundledAsset } from "../lib/assets";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

interface AboutProps {
  id: string;
  number: string;
  person: PersonalInformation;
  about: ProfessionalSummary["about"];
  /** About paragraphs after `{{tokens}}` have been replaced. */
  paragraphs: string[];
  stats: Stat[];
}

export function About({ id, number, person, about, paragraphs, stats }: AboutProps) {
  const photo = resolveBundledAsset(person.photo.file);
  const details: { label: string; value?: string; href?: string }[] = [
    { label: "Location", value: person.location },
    { label: "Email", value: person.email, href: person.email ? `mailto:${person.email}` : undefined },
    {
      label: "Phone",
      value: person.phone,
      href: person.phone ? `tel:${person.phone.replace(/[^+\d]/g, "")}` : undefined,
    },
  ];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading number={number} title={SECTION_TITLES.about} lines={about.heading} id={`${id}-title`} />

      <div className="grid gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-4">
          {photo && (
            <div className="relative overflow-hidden bg-ground-raised" style={{ aspectRatio: "768 / 1077" }}>
              <img
                src={photo}
                alt={person.photo.alt}
                width={768}
                height={1077}
                loading="lazy"
                decoding="async"
                className="size-full object-cover opacity-90"
              />
              <span className="absolute inset-x-0 bottom-0 h-px bg-accent/40" />
            </div>
          )}
          <dl className="mt-4">
            {details
              .filter((detail) => detail.value)
              .map((detail) => (
                <div key={detail.label} className="flex justify-between gap-4 border-b border-rule py-2.5">
                  <dt className="font-mono text-xs text-ink-muted">{detail.label}</dt>
                  <dd className="break-words text-right font-mono text-xs text-ink">
                    {detail.href ? (
                      <a href={detail.href} className="transition-colors duration-200 hover:text-accent">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
          </dl>
        </Reveal>

        <Reveal className="flex flex-col justify-center md:col-span-8" delay={100}>
          <div className="space-y-5 text-base leading-relaxed text-ink-soft">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {stats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 border-l border-t border-rule md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse justify-end border-b border-r border-rule p-5">
                  <dt className="mt-2 font-mono text-xs leading-snug text-ink-muted">{stat.label}</dt>
                  <dd className="font-display text-4xl font-light text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  );
}
