import type { YearMonth } from "../types/portfolio.ts";

/**
 * Month-aware date helpers. All inputs are "YYYY-MM" strings and all calculations
 * are done on whole calendar months, so results do not depend on the day of the
 * month or on the visitor's time zone beyond the current month.
 *
 * Duration rule: months between two dates are `end - start` (Mar 2019 to Dec 2021
 * is 33 months, "2 yrs 9 mos"). The current month is not counted as a full month.
 */

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function parseYearMonth(value: YearMonth): { year: number; month: number } {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
  if (!match) {
    throw new Error(`Invalid year-month "${value}". Use the format YYYY-MM.`);
  }
  return { year: Number(match[1]), month: Number(match[2]) };
}

export function toYearMonth(date: Date): YearMonth {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}

/** Whole months from `start` to `end` (never negative). `end` defaults to the current month. */
export function monthsBetween(start: YearMonth, end: YearMonth | Date): number {
  const from = parseYearMonth(start);
  const to = parseYearMonth(typeof end === "string" ? end : toYearMonth(end));
  return Math.max(0, (to.year - from.year) * 12 + (to.month - from.month));
}

/** Completed years, for headlines such as "7+ years". */
export function completedYears(start: YearMonth, now: Date): number {
  return Math.floor(monthsBetween(start, now) / 12);
}

/** "4 yrs 3 mos", "9 mos", "2 yrs". Returns "" for zero months. */
export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

/** "Sep 2022" */
export function formatYearMonth(value: YearMonth): string {
  const { year, month } = parseYearMonth(value);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

/** True once the month after `expires` has started. A badge expiring in Oct 2031 is valid through 31 Oct 2031. */
export function isExpired(expires: YearMonth, now: Date): boolean {
  parseYearMonth(expires); // throws on a malformed value
  return toYearMonth(now) > expires; // "YYYY-MM" strings sort chronologically
}

/** Sort key for newest-first ordering. Missing dates sort last. */
export function yearMonthSortValue(value?: YearMonth): number {
  if (!value) return Number.NEGATIVE_INFINITY;
  const { year, month } = parseYearMonth(value);
  return year * 12 + month;
}
