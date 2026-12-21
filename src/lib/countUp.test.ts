import { describe, expect, it } from "vitest";
import { easeOutCubic, parseStat, valueAt } from "./countUp";

describe("count-up maths", () => {
  it("parses a number with prefix and suffix", () => {
    expect(parseStat("7+")).toEqual({ prefix: "", value: 7, suffix: "+" });
    expect(parseStat("16")).toEqual({ prefix: "", value: 16, suffix: "" });
    expect(parseStat("~12k")).toEqual({ prefix: "~", value: 12, suffix: "k" });
    expect(parseStat("n/a")).toBeUndefined();
    expect(parseStat("3.5")).toBeUndefined();
  });

  it("eases from 0 to 1 and clamps", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(-1)).toBe(0);
    expect(easeOutCubic(2)).toBe(1);
    expect(easeOutCubic(0.5)).toBeGreaterThan(0.5);
  });

  it("returns whole numbers that end exactly on the target", () => {
    expect(valueAt(16, 0, 1000)).toBe(0);
    expect(valueAt(16, 1000, 1000)).toBe(16);
    expect(valueAt(16, 5000, 1000)).toBe(16);
    expect(Number.isInteger(valueAt(16, 333, 1000))).toBe(true);
    expect(valueAt(16, 10, 0)).toBe(16);
  });
});
