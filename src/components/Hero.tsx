import { Fragment } from "react";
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
      className="mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-end px-6 pb-12 pt-32 md:px-10 md:pb-16"
    >
      <p className="eyebrow hero-rise mb-7 text-accent" style={delay(0)}>
        {person.designation}
      </p>

      <h1
        id="hero-title"
        className="hero-rise mb-10 font-display text-[clamp(3rem,13vw,11rem)] font-light leading-[0.92] tracking-tight"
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

      <div className="grid items-end gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          {headline.length > 0 && (
            <p
              className="hero-rise mb-7 max-w-2xl font-display text-2xl font-light leading-snug md:text-4xl"
              style={delay(220)}
            >
              {headline.map((line, index) => (
                <Fragment key={line}>
                  <span
                    className={`block ${headline.length > 1 && index === headline.length - 1 ? "italic text-ink-soft" : ""}`}
                  >
                    {line}
                  </span>
                  {index < headline.length - 1 && " "}
                </Fragment>
              ))}
            </p>
          )}
          <p className="hero-rise max-w-lg text-base leading-relaxed text-ink-soft md:text-lg" style={delay(320)}>
            {intro}
          </p>
          {availability.indicator && (
            <p className="hero-rise mt-8 inline-flex items-center gap-3 border border-rule px-3.5 py-2 font-mono text-xs text-ink-soft" style={delay(380)}>
              <span className="relative flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {availability.indicator}
            </p>
          )}
        </div>

        <div className="hero-rise flex flex-col gap-6 md:col-span-5 md:items-end" style={delay(420)}>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a href="#work" className="btn btn-primary">
              Explore My Work
              <ArrowRightIcon />
            </a>
            {resumeUrl && (
              <a href={resumeUrl} download className="btn btn-quiet">
                Download Resume
                <DownloadIcon />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Hairline that draws itself in, with where I am and where to find me */}
      <div className="mt-14 md:mt-20">
        <div className="draw-line h-px bg-linear-to-r from-accent to-rule" aria-hidden="true" />
        <div className="hero-rise mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3" style={delay(560)}>
          <p className="font-mono text-xs text-ink-muted">
            {person.location}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            {person.organisation}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1" aria-label="Profiles and contact">
            {socialLinks.map((link) => (
              <li key={link.url}>
                <ExternalLink href={link.url} className="text-link">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href="#contact" className="text-link">
                Let&apos;s Connect
                <ArrowRightIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
