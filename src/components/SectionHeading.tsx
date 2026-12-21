import { Fragment, type ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Numbered divider row: "01 ———— ABOUT". Keeps the original editorial style. */
export function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-4 md:mb-14" aria-hidden="true">
      <span className="font-mono text-xs text-accent">{number}</span>
      <span className="h-px flex-1 bg-rule" />
      <span className="eyebrow">{title}</span>
    </div>
  );
}

/** Large decorative numeral. Faint on purpose and hidden from assistive technology. */
export function SectionNumeral({ number }: { number: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[5.5rem] font-light italic leading-none text-accent/[0.16] sm:text-[7rem] md:-top-12 md:text-[11rem]"
    >
      {number}
    </span>
  );
}

interface SectionTitleProps {
  id: string;
  /** Heading lines. The last line is italic when there is more than one. */
  lines: string[];
  className?: string;
}

/** The `h2` of a section, in large editorial type. */
export function SectionTitle({ id, lines, className = "" }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={`relative font-display text-[2.5rem] font-light leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl ${className}`}
    >
      {lines.map((line, index) => (
        <Fragment key={line}>
          <span className={`block ${lines.length > 1 && index === lines.length - 1 ? "italic text-ink-soft" : ""}`}>
            {line}
          </span>
          {/* A real space between the lines, so the heading reads and indexes as one sentence. */}
          {index < lines.length - 1 && " "}
        </Fragment>
      ))}
    </h2>
  );
}

interface SectionHeadingProps {
  number: string;
  title: string;
  lines: string[];
  /** Id of the heading element (used for aria-labelledby on the section). */
  id: string;
  description?: ReactNode;
  className?: string;
}

/** Section divider, large numeral, `h2` and optional description. */
export function SectionHeading({ number, title, lines, id, description, className = "" }: SectionHeadingProps) {
  return (
    <header className={`mb-12 md:mb-20 ${className}`}>
      <SectionLabel number={number} title={title} />
      <Reveal>
        <div className="relative">
          <SectionNumeral number={number} />
          <SectionTitle id={id} lines={lines} />
        </div>
        {description && (
          <p className="relative mt-7 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            {description}
          </p>
        )}
      </Reveal>
    </header>
  );
}
