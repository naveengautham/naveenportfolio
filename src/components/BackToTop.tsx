import { useScrolledPast } from "../hooks/useScrolledPast";
import { ArrowUpIcon } from "./Icons";

/** Appears after scrolling down. Scrolls smoothly unless the visitor prefers reduced motion (see index.css). */
export function BackToTop() {
  const visible = useScrolledPast(700);
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-5 right-5 z-40 inline-flex size-11 items-center justify-center border border-rule bg-ground/90 text-ink-soft backdrop-blur transition-colors duration-200 hover:border-accent hover:text-accent md:bottom-8 md:right-8"
      aria-label="Back to top"
    >
      <ArrowUpIcon />
    </button>
  );
}
