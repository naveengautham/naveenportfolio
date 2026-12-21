import type {
  EngineeringPhilosophy as PhilosophyData,
  PersonalInformation,
  SocialLink,
} from "../types/portfolio";
import type { Stat } from "../lib/content";
import type { LinkTargets } from "../lib/richText";
import { resolveBundledAsset } from "../lib/assets";
import { SECTION_TITLES } from "../lib/sections";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { SectionLabel, SectionNumeral, SectionTitle } from "./SectionHeading";
import { ChapterAccordion, ChapterTabs, type ResolvedChapter } from "./ChapterViews";
import { EngineeringPhilosophy } from "./EngineeringPhilosophy";
import { CountUp } from "./CountUp";
import { ExternalLink } from "./ExternalLink";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";

interface WhoAmISectionProps {
  id: string;
  number: string;
  person: PersonalInformation;
  heading: string[];
  chapters: ResolvedChapter[];
  targets: LinkTargets;
  socialLinks: SocialLink[];
  stats: Stat[];
  philosophy: PhilosophyData;
}

/**
 * "Who am I": portrait and name on the left, heading and five story chapters on the right.
 * Chapters are tabs on wider screens and an accordion on phones. Followed by the
 * engineering principles.
 */
export function WhoAmISection({
  id,
  number,
  person,
  heading,
  chapters,
  targets,
  socialLinks,
  stats,
  philosophy,
}: WhoAmISectionProps) {
  const photo = resolveBundledAsset(person.photo.file);
  const tabsLayout = useMediaQuery("(min-width: 768px)", true);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionLabel number={number} title={SECTION_TITLES.about} />

      <div className="grid gap-12 md:grid-cols-12 md:gap-14 lg:gap-20">
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div className="mx-auto max-w-[18rem] md:mx-0 md:max-w-none">
            {photo && <Portrait src={photo} alt={person.photo.alt} width={768} height={1077} />}
            <div className="mt-8">
              <p className="font-display text-3xl font-light">{person.fullName}</p>
              <p className="mt-2 font-mono text-xs text-accent">{person.designation}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">{person.location}</p>
              {socialLinks.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1" aria-label="Profiles">
                  {socialLinks.map((link) => (
                    <li key={link.url}>
                      <ExternalLink href={link.url} className="text-link">
                        {link.label}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-7 lg:col-span-8">
          <div className="relative mb-10 md:mb-14">
            <SectionNumeral number={number} />
            <SectionTitle id={`${id}-title`} lines={heading} />
          </div>
          {tabsLayout ? (
            <ChapterTabs chapters={chapters} targets={targets} />
          ) : (
            <ChapterAccordion chapters={chapters} targets={targets} />
          )}
        </div>
      </div>

      {stats.length > 0 && (
        <Reveal className="mt-20 md:mt-28">
          <dl className="grid grid-cols-2 border-l border-t border-rule md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse justify-end border-b border-r border-rule p-5 md:p-7">
                <dt className="mt-3 font-mono text-xs leading-snug text-ink-muted">{stat.label}</dt>
                <dd className="font-display text-5xl font-light text-ink md:text-6xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      <EngineeringPhilosophy data={philosophy} />
    </section>
  );
}
