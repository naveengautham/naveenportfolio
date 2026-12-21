import { useId, useRef, useState } from "react";
import type { LinkTargets } from "../lib/richText";
import { ArrowRightIcon, ChevronDownIcon } from "./Icons";
import { RichText } from "./RichText";

export interface ResolvedChapter {
  id: string;
  title: string;
  /** Paragraphs with `{{tokens}}` already replaced. Link markers are resolved when rendered. */
  paragraphs: string[];
}

interface ViewProps {
  chapters: ResolvedChapter[];
  targets: LinkTargets;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** First paragraph is set larger as a lead-in. */
function ChapterText({ chapter, targets }: { chapter: ResolvedChapter; targets: LinkTargets }) {
  return (
    <div className="max-w-[62ch] space-y-5">
      {chapter.paragraphs.map((paragraph, index) => (
        <p
          key={paragraph}
          className={
            index === 0
              ? "font-display text-xl font-light leading-snug text-ink md:text-2xl"
              : "text-base leading-relaxed text-ink-soft md:text-[1.0625rem]"
          }
        >
          <RichText text={paragraph} targets={targets} />
        </p>
      ))}
    </div>
  );
}

/**
 * Desktop: WAI-ARIA tabs. Arrow keys, Home and End move between chapters and select them.
 * Chapters never change on their own.
 */
export function ChapterTabs({ chapters, targets }: ViewProps) {
  const [index, setIndex] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = chapters[index];
  const last = chapters.length - 1;

  const select = (next: number, moveFocus = false) => {
    const clamped = Math.min(last, Math.max(0, next));
    setIndex(clamped);
    if (moveFocus) tabs.current[clamped]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % chapters.length,
      ArrowDown: (index + 1) % chapters.length,
      ArrowLeft: (index - 1 + chapters.length) % chapters.length,
      ArrowUp: (index - 1 + chapters.length) % chapters.length,
      Home: 0,
      End: last,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key], true);
    }
  };

  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Chapters"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-x-6 gap-y-1 border-b border-rule"
      >
        {chapters.map((chapter, i) => {
          const selected = i === index;
          return (
            <button
              key={chapter.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={tabId(i)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`group relative -mb-px flex min-h-11 items-baseline gap-2.5 border-b py-3 text-left transition-colors duration-200 ${
                selected ? "border-accent text-ink" : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
              <span className="font-mono text-xs uppercase" style={{ letterSpacing: "0.12em" }}>
                {chapter.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(index)}
        tabIndex={0}
        className="chapter-in mt-10 min-h-[22rem]"
      >
        <p className="eyebrow mb-3 text-accent">Chapter {pad(index + 1)}</p>
        <h3 className="mb-7 font-display text-3xl font-light italic text-ink-soft md:text-4xl">{active.title}</h3>
        <ChapterText chapter={active} targets={targets} />
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-5">
        <button
          type="button"
          className="text-link aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          aria-disabled={index === 0}
          onClick={() => select(index - 1)}
        >
          <ArrowRightIcon className="rotate-180" />
          Previous
          <span className="sr-only"> chapter</span>
        </button>
        <p className="font-mono text-xs text-ink-muted" aria-live="polite">
          {pad(index + 1)} / {pad(chapters.length)}
          <span className="sr-only">: {active.title}</span>
        </p>
        <button
          type="button"
          className="text-link aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          aria-disabled={index === last}
          onClick={() => select(index + 1)}
        >
          Next
          <span className="sr-only"> chapter</span>
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  );
}

/** Mobile: an accordion. One chapter open at a time; the open one can be closed again. */
export function ChapterAccordion({ chapters, targets }: ViewProps) {
  const [open, setOpen] = useState<string | null>(chapters[0]?.id ?? null);
  const uid = useId();

  return (
    <div className="border-t border-rule">
      {chapters.map((chapter, i) => {
        const isOpen = open === chapter.id;
        const buttonId = `${uid}-button-${i}`;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={chapter.id} className="border-b border-rule">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : chapter.id)}
                className="flex min-h-14 w-full items-center gap-4 py-4 text-left"
              >
                <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                <span
                  className={`flex-1 font-display text-2xl font-light transition-colors duration-200 ${
                    isOpen ? "italic text-ink" : "text-ink-soft"
                  }`}
                >
                  {chapter.title}
                </span>
                <ChevronDownIcon
                  className={`shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="pb-8 pt-1">
              <div className="chapter-in">
                <ChapterText chapter={chapter} targets={targets} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
