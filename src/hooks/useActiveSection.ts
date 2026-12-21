import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in the middle band of the viewport.
 * Returns "" while the hero (or nothing) is in view.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState("");
  const key = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // Earliest section in page order that is inside the band.
        setActive(ids.find((id) => visible.has(id)) ?? "");
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // `key` stands in for the ids array so a new array with the same ids does not re-subscribe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
