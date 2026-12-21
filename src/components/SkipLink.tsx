/** First focusable element on the page. Visible only when focused. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ground focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:text-accent focus:outline focus:outline-2 focus:outline-accent"
    >
      Skip to main content
    </a>
  );
}
