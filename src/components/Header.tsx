import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "../types/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { ChevronDownIcon } from "./Icons";

interface HeaderProps {
  /** Initials shown as the logo mark. */
  initials: string;
  fullName: string;
  primary: NavItem[];
  more: NavItem[];
}

export function Header({ initials, fullName, primary, more }: HeaderProps) {
  const scrolled = useScrolledPast(60);
  const allItems = [...primary, ...more];
  const active = useActiveSection(allItems.map((item) => item.sectionId));

  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const mobileId = useId();
  const moreId = useId();

  // Escape closes whichever menu is open and returns focus to its button.
  useEffect(() => {
    if (!menuOpen && !moreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (moreOpen) {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, moreOpen]);

  // While the full-height menu is open the page behind it does not scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Clicking outside the "More" menu closes it.
  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [moreOpen]);

  // Keep Tab inside the open mobile menu: the menu button plus the menu links.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || !menuOpen) return;
    const stops = [menuButtonRef.current, ...Array.from(drawerRef.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const linkClass = (sectionId: string) => `nav-link ${active === sectionId ? "text-accent" : ""}`;
  const moreIsActive = more.some((item) => item.sectionId === active);

  return (
    <header
      onKeyDown={onKeyDown}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || menuOpen
          ? "border-rule bg-ground/95 backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
      >
        <a
          href="#top"
          aria-label={`${initials}, ${fullName}, back to top`}
          className="font-mono text-sm uppercase text-accent transition-colors duration-200 hover:text-accent-bright"
          style={{ letterSpacing: "0.2em" }}
        >
          {initials}
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {primary.map((item) => (
            <li key={item.sectionId}>
              <a
                href={`#${item.sectionId}`}
                className={`${linkClass(item.sectionId)} relative block py-2 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 ${
                  active === item.sectionId ? "after:scale-x-100" : "hover:after:scale-x-100"
                }`}
                aria-current={active === item.sectionId ? "location" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
          {more.length > 0 && (
            <li ref={moreRef} className="relative">
              <button
                ref={moreButtonRef}
                type="button"
                className={`nav-link inline-flex items-center gap-1.5 py-2 ${moreIsActive ? "text-accent" : ""}`}
                aria-expanded={moreOpen}
                aria-controls={moreId}
                onClick={() => setMoreOpen((open) => !open)}
              >
                More
                <ChevronDownIcon
                  width={11}
                  height={11}
                  className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>
              <ul
                id={moreId}
                hidden={!moreOpen}
                className="absolute right-0 top-full mt-3 min-w-44 border border-rule bg-ground-raised py-2"
              >
                {more.map((item) => (
                  <li key={item.sectionId}>
                    <a
                      href={`#${item.sectionId}`}
                      className={`${linkClass(item.sectionId)} block px-4 py-2.5`}
                      aria-current={active === item.sectionId ? "location" : undefined}
                      onClick={() => setMoreOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>

        {/* Mobile and tablet toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          className="-mr-2 flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={mobileId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            className={`block h-px w-6 bg-ink transition-transform duration-300 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-ink transition-transform duration-300 ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile and tablet: full-height menu with large numbered links */}
      <div
        id={mobileId}
        ref={drawerRef}
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-rule bg-ground px-6 pb-12 pt-4 lg:hidden"
      >
        <ul>
          {allItems.map((item, index) => (
            <li key={item.sectionId} className="border-b border-rule">
              <a
                href={`#${item.sectionId}`}
                className={`flex min-h-16 items-baseline gap-5 py-4 transition-colors duration-200 hover:text-accent ${
                  active === item.sectionId ? "text-accent" : "text-ink"
                }`}
                aria-current={active === item.sectionId ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="font-mono text-xs text-accent" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-3xl font-light">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
