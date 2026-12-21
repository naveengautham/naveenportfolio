import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { CountUp } from "./CountUp";

const reducedMotion = (reduce: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

const visible = () => document.querySelector("[aria-hidden='true']")!.textContent;

describe("CountUp", () => {
  beforeEach(() =>
    vi.useFakeTimers({
      toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout", "clearTimeout", "Date"],
    }),
  );
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("counts up to the final value, keeping prefix and suffix", () => {
    reducedMotion(false);
    render(<CountUp value="7+" duration={1000} />);
    expect(visible()).toMatch(/^\d\+$/);

    act(() => void vi.advanceTimersByTime(300));
    const midway = Number.parseInt(visible()!, 10);
    expect(midway).toBeGreaterThan(0);
    expect(midway).toBeLessThan(8);

    act(() => void vi.advanceTimersByTime(1500));
    expect(visible()).toBe("7+");
  });

  it("always exposes the final value to screen readers, from the start", () => {
    reducedMotion(false);
    render(<CountUp value="16" />);
    expect(screen.getByText("16", { selector: ".sr-only" })).toBeInTheDocument();
  });

  it("shows the final value immediately with reduced motion", () => {
    reducedMotion(true);
    render(<CountUp value="16" />);
    expect(visible()).toBe("16");
  });

  it("renders text that is not a whole number as-is", () => {
    reducedMotion(false);
    render(<CountUp value="n/a" />);
    expect(screen.getByText("n/a")).toBeInTheDocument();
  });
});
