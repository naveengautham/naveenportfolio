import type { Availability, PersonalInformation, ProfessionalSummary, SocialLink } from "../types/portfolio";
import { ArrowRightIcon, DownloadIcon } from "./Icons";
import { ExternalLink } from "./ExternalLink";

interface HeroProps {
  person: PersonalInformation;
  summary: ProfessionalSummary;
  availability: Availability;
  socialLinks: SocialLink[];
  /** Resolved resume URL. The button is hidden when the file does not exist. */
  resumeUrl?: string;
  /** Intro text after `{{tokens}}` have been replaced. */
  intro: string;
}

/** Stagger helper for the entrance animation. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero({ person, summary, availability, socialLinks, resumeUrl, intro }: HeroProps) {
  const [firstName, ...rest] = person.fullName.split(" ");
  const lastName = rest.join(" ");
  const headline = summary.headline;

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-20"
    >
      <p className="eyebrow hero-rise mb-6 text-accent" style={delay(0)}>
        {person.designation}
      </p>

      <h1
        id="hero-title"
        className="hero-rise mb-8 font-display text-5xl font-light leading-none sm:text-6xl md:text-8xl lg:text-9xl"
        style={delay(100)}
      >
        {firstName}
        {lastName && (
          <>
            {" "}
            <br />
            <span className="italic text-ink-muted">{lastName}</span>
          </>
        )}
      </h1>

      {headline.length > 0 && (
        <p
          className="hero-rise mb-8 max-w-2xl font-display text-2xl font-light leading-snug md:text-3xl"
          style={delay(200)}
        >
          {headline.map((line, index) => (
            <span
              key={line}
              className={`block ${headline.length > 1 && index === headline.length - 1 ? "italic text-ink-soft" : ""}`}
            >
              {line}
            </span>
          ))}
        </p>
      )}

      <div className="grid items-end gap-10 md:grid-cols-2">
        <div className="hero-rise" style={delay(300)}>
          <p className="max-w-lg text-base leading-relaxed text-ink-soft md:text-lg">{intro}</p>
          {availability.indicator && (
            <p className="mt-6 inline-flex items-center gap-3 font-mono text-xs text-ink-soft">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {availability.indicator}
            </p>
          )}
        </div>

        <div className="hero-rise flex flex-col gap-5 md:items-end" style={delay(400)}>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap md:justify-end">
            <a href="#work" className="btn btn-primary">
              View My Work
              <ArrowRightIcon />
            </a>
            {resumeUrl && (
              <a href={resumeUrl} download className="btn btn-quiet">
                Download Resume
                <DownloadIcon />
              </a>
            )}
            <a href="#contact" className="btn btn-quiet">
              Let&apos;s Connect
            </a>
          </div>
          {socialLinks.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Profiles">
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
    </section>
  );
}
