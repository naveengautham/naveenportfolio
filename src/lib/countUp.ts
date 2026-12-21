export interface ParsedStat {
  prefix: string;
  value: number;
  suffix: string;
}

/** "7+" becomes { prefix: "", value: 7, suffix: "+" }. Returns undefined if there is no whole number. */
export function parseStat(text: string): ParsedStat | undefined {
  const match = /^(\D*)(\d+)(\D*)$/.exec(text.trim());
  if (!match) return undefined;
  return { prefix: match[1], value: Number(match[2]), suffix: match[3] };
}

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

/** Value to show `elapsed` ms into an animation of `duration` ms. Always whole numbers. */
export function valueAt(target: number, elapsed: number, duration: number): number {
  if (duration <= 0) return target;
  return Math.round(target * easeOutCubic(elapsed / duration));
}
