import type { Education } from "../types/portfolio";

/** Compact education block, styled to match the career timeline. */
export function EducationList({ items }: { items: Education[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-16 border-t border-rule pt-10 md:mt-20">
      <h3 className="mb-6 font-display text-2xl font-light md:text-3xl">
        <span className="italic text-ink-soft">Education</span>
      </h3>
      <ul className="space-y-6">
        {items.map((item) => {
          const years = [item.startYear, item.endYear].filter(Boolean).join(" – ");
          return (
            <li key={`${item.institution}-${item.degree}`} className="grid gap-1 md:grid-cols-12 md:gap-6">
              <p className="font-mono text-xs text-ink-muted md:col-span-3 md:pt-1.5">{years}</p>
              <div className="md:col-span-9">
                <p className="text-lg text-ink">{item.institution}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {item.degree}
                  {item.specialisation ? `, ${item.specialisation}` : ""}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
