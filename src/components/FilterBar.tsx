interface FilterBarProps<T extends string> {
  /** Accessible name for the group, for example "Filter credentials by category". */
  label: string;
  options: { value: T; label?: string }[];
  selected: T;
  onChange: (value: T) => void;
}

/** Toggle-button filter. Uses aria-pressed so screen readers announce the selected filter. */
export function FilterBar<T extends string>({ label, options, selected, onChange }: FilterBarProps<T>) {
  if (options.length <= 1) return null;
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === selected;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-10 border px-3.5 py-2 font-mono text-xs transition-colors duration-200 ${
              active
                ? "border-accent bg-accent/10 text-accent"
                : "border-rule text-ink-soft hover:border-ink-muted hover:text-ink"
            }`}
          >
            {option.label ?? option.value}
          </button>
        );
      })}
    </div>
  );
}
