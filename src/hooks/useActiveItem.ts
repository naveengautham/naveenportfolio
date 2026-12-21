import { useEffect, useState, type RefObject } from "react";

/**
 * Returns the `data-id` of the child of `listRef` that currently crosses the middle of the
 * viewport. Used to highlight the active milestone in the timeline.
 */
export function useActiveItem(listRef: RefObject<HTMLElement | null>, itemCount: number): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-id]"));
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.id ?? "";
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        const first = items.find((item) => visible.has(item.dataset.id ?? ""));
        if (first) setActive(first.dataset.id ?? "");
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [listRef, itemCount]);

  return active;
}
