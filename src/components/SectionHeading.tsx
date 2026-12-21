import type { ReactNode } from "react";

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

interface SectionHeadingProps {
  number: string;
  title: string;
  /** Heading lines. The last line is italic when there is more than one. */
  lines: string[];
  id: string;
  description?: ReactNode;
  className?: string;
}

/** Section divider plus an `h2`. `id` is the id of the heading element. */
export function SectionHeading({
  number,
  title,
  lines,
  id,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <header className={`mb-10 md:mb-14 ${className}`}>
      <SectionLabel number={number} title={title} />
      <h2
        id={id}
        className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
      >
        {lines.map((line, index) => (
          <span
            key={line}
            className={`block ${lines.length > 1 && index === lines.length - 1 ? "italic text-ink-soft" : ""}`}
          >
            {line}
          </span>
        ))}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">{description}</p>
      )}
    </header>
  );
}
