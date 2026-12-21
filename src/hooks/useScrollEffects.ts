import { useEffect, type RefObject } from "react";

/** Runs `update` on scroll and resize, at most once per animation frame. */
function useFrameScroll(update: () => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
    // `update` is recreated every render by design; the effect only needs to run when `enabled` changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
}

/**
 * Writes how far the viewport centre has travelled through an element (0 to 1) to the CSS
 * variable `--p`, without re-rendering React. Used for the timeline's gold line.
 */
export function useScrollProgressVar(ref: RefObject<HTMLElement | null>) {
  useFrameScroll(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const progress = (window.innerHeight * 0.5 - rect.top) / Math.max(rect.height, 1);
    el.style.setProperty("--p", String(Math.min(1, Math.max(0, progress))));
  }, true);
}

/**
 * Gentle vertical drift for an image inside an overflow-hidden frame.
 * `strength` is the maximum offset in pixels. Does nothing when `enabled` is false
 * (small screens or reduced motion), leaving the image still.
 */
export function useParallax(
  frameRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLElement | null>,
  strength: number,
  enabled: boolean,
) {
  useFrameScroll(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;
    const rect = frame.getBoundingClientRect();
    const range = window.innerHeight / 2 + rect.height / 2;
    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / range; // -1 .. 1
    const clamped = Math.min(1, Math.max(-1, offset));
    image.style.transform = `translate3d(0, ${(clamped * strength).toFixed(1)}px, 0)`;
  }, enabled);

  // Reset when switched off, so the image does not stay offset after a resize or setting change.
  useEffect(() => {
    if (!enabled && imageRef.current) imageRef.current.style.transform = "";
  }, [enabled, imageRef]);
}

/** Page scroll progress (0 to 1) written to `--progress` on the element. */
export function usePageProgressVar(ref: RefObject<HTMLElement | null>) {
  useFrameScroll(() => {
    const el = ref.current;
    if (!el) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    el.style.setProperty("--progress", String(Math.min(1, Math.max(0, progress))));
  }, true);
}
