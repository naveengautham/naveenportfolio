import { useRef } from "react";
import { useMediaQuery, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useParallax } from "../hooks/useScrollEffects";

interface PortraitProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Portrait with a thin offset gold frame. On large screens (and only without reduced
 * motion) the photo drifts a few pixels as you scroll. The photo keeps its natural
 * proportions: the frame has the photo's own aspect ratio.
 */
export function Portrait({ src, alt, width, height }: PortraitProps) {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const wide = useMediaQuery("(min-width: 1024px)", false);
  const reduced = usePrefersReducedMotion();
  useParallax(frame, image, 10, wide && !reduced);

  return (
    <div className="relative">
      {/* Decorative offset frame */}
      <span
        aria-hidden="true"
        className="absolute -bottom-3 -left-3 hidden size-full border border-accent/35 sm:block"
      />
      <div
        ref={frame}
        className="relative overflow-hidden bg-ground-raised"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        <img
          ref={image}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 -top-[2.5%] h-[105%] w-full object-cover opacity-95 will-change-transform"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-accent/50" />
      </div>
    </div>
  );
}
