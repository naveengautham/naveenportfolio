import { useRef } from "react";
import { usePageProgressVar } from "../hooks/useScrollEffects";

/** Thin gold reading-progress line at the very top of the page. Decorative only. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  usePageProgressVar(ref);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
      <div className="scroll-progress size-full bg-accent" />
    </div>
  );
}
