import { useEffect, useRef, useState } from "react";
import { parseStat, valueAt } from "../lib/countUp";
import { useInView } from "../hooks/useInView";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

interface CountUpProps {
  /** The final text, for example "7+" or "16". */
  value: string;
  duration?: number;
}

/**
 * Counts up to `value` the first time it scrolls into view.
 * Screen readers always get the final value (visually hidden text). With reduced motion,
 * or if the value is not a whole number, the final value is shown immediately.
 */
export function CountUp({ value, duration = 1200 }: CountUpProps) {
  const parsed = parseStat(value);
  const reduced = usePrefersReducedMotion();
  const animate = Boolean(parsed) && !reduced && typeof IntersectionObserver !== "undefined";
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [current, setCurrent] = useState<number | null>(null);
  const started = useRef(false);

  // Depend on the plain number, not on `parsed` (a new object every render), or each frame's
  // re-render would cancel and restart the effect and the count would freeze.
  const target = parsed?.value;

  useEffect(() => {
    if (!animate || target === undefined || !inView || started.current) return;
    started.current = true;
    let start: number | null = null;
    let frame = 0;
    const tick = (now: number) => {
      // Use the frame clock for both start and elapsed so they always agree.
      if (start === null) start = now;
      const elapsed = now - start;
      setCurrent(valueAt(target, elapsed, duration));
      if (elapsed < duration) frame = requestAnimationFrame(tick);
      else setCurrent(target);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, inView, target, duration]);

  if (!parsed) return <span>{value}</span>;

  // Before the count starts the number shows 0; without animation it shows the final value.
  const shown = animate ? (current ?? 0) : parsed.value;
  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {parsed.prefix}
        {shown}
        {parsed.suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
