import { useEffect, useState } from "react";

/** True once the page has scrolled further than `threshold` pixels. */
export function useScrolledPast(threshold = 60): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = () => setPast(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return past;
}
