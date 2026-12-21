import { describe, expect, it } from "vitest";
import {
  completedYears,
  formatDuration,
  formatYearMonth,
  isExpired,
  monthsBetween,
  parseYearMonth,
  toYearMonth,
  yearMonthSortValue,
} from "./dates";
import { portfolioData } from "../data/portfolioData";

const DEC_2026 = new Date(2026, 11, 21);

describe("dates", () => {
  it("parses and rejects year-month strings", () => {
    expect(parseYearMonth("2022-09")).toEqual({ year: 2022, month: 9 });
    expect(() => parseYearMonth("2022-13")).toThrow();
    expect(() => parseYearMonth("Sep 2022")).toThrow();
    expect(() => parseYearMonth("2022-9")).toThrow();
  });

  it("converts a Date to year-month", () => {
    expect(toYearMonth(new Date(2026, 0, 31))).toBe("2026-01");
  });

  it("counts whole months between two dates", () => {
    expect(monthsBetween("2019-03", DEC_2026)).toBe(93);
    expect(monthsBetween("2022-09", DEC_2026)).toBe(51);
    expect(monthsBetween("2021-12", "2022-09")).toBe(9);
    expect(monthsBetween("2026-12", "2019-03")).toBe(0); // never negative
  });

  it("calculates completed years month-aware, not by calendar year", () => {
    const start = "2019-03";
    expect(completedYears(start, new Date(2026, 1, 28))).toBe(6); // Feb 2026: 83 months
    expect(completedYears(start, new Date(2026, 2, 1))).toBe(7); // Mar 2026: 84 months
    expect(completedYears(start, DEC_2026)).toBe(7);
    expect(completedYears(start, new Date(2027, 2, 1))).toBe(8);
  });

  it("formats durations", () => {
    expect(formatDuration(93)).toBe("7 yrs 9 mos");
    expect(formatDuration(33)).toBe("2 yrs 9 mos");
    expect(formatDuration(9)).toBe("9 mos");
    expect(formatDuration(12)).toBe("1 yr");
    expect(formatDuration(13)).toBe("1 yr 1 mo");
    expect(formatDuration(0)).toBe("");
  });

  it("formats year-month labels", () => {
    expect(formatYearMonth("2022-09")).toBe("Sep 2022");
    expect(formatYearMonth("2031-10")).toBe("Oct 2031");
  });

  it("treats a credential as valid through the end of its expiry month", () => {
    expect(isExpired("2026-12", new Date(2026, 11, 31))).toBe(false);
    expect(isExpired("2026-12", new Date(2027, 0, 1))).toBe(true);
    expect(isExpired("2031-10", DEC_2026)).toBe(false);
  });

  it("sorts missing dates last", () => {
    expect(yearMonthSortValue(undefined)).toBe(Number.NEGATIVE_INFINITY);
    expect(yearMonthSortValue("2026-12")).toBeGreaterThan(yearMonthSortValue("2026-08"));
  });

  it("does not double count: the three roles are contiguous and sum to the career length", () => {
    // Overlapping LinkedIn positions at Cognizant are one entry, so durations add up exactly.
    const total = monthsBetween(portfolioData.personalInformation.careerStart, DEC_2026);
    const sum = portfolioData.experience.reduce(
      (acc, entry) => acc + monthsBetween(entry.start, entry.end ?? DEC_2026),
      0,
    );
    expect(sum).toBe(total);
  });
});
