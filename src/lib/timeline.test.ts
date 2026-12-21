import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import { buildTimeline, yearKey } from "./timeline";
import type { ExperienceEntry } from "../types/portfolio";

const { experience, careerEvolution } = portfolioData;

describe("career timeline", () => {
  it("merges milestones and employment newest first, with Next on top", () => {
    const items = buildTimeline(experience, careerEvolution);
    expect(items.map((i) => i.id)).toEqual([
      "next",
      "independent-apps",
      "ai-credentials",
      "genai-copilot",
      "join-accenture",
      "join-tcs",
      "start-cognizant",
      "degree",
    ]);
    expect(items.map((i) => i.year)).toEqual(["Next", "2026", "2026", "2025", "2022", "2021", "2019", "2018"]);
  });

  it("attaches each company's card to its milestone, once", () => {
    const items = buildTimeline(experience, careerEvolution);
    expect(items.filter((i) => i.entry).map((i) => i.entry!.id)).toEqual([
      "accenture",
      "tata-consultancy-services",
      "cognizant",
    ]);
  });

  it("still shows an experience entry that no milestone mentions", () => {
    const extra: ExperienceEntry = {
      id: "new-co",
      company: "New Co",
      designation: "Lead",
      start: "2027-03",
    };
    const items = buildTimeline([...experience, extra], careerEvolution);
    const added = items.find((i) => i.entry?.id === "new-co");
    expect(added?.year).toBe("2027");
    expect(items.findIndex((i) => i.id === "experience-new-co")).toBeLessThan(
      items.findIndex((i) => i.id === "independent-apps"),
    );
  });

  it("ignores unpublished companies and unknown company ids", () => {
    const hidden = experience.map((e) => (e.id === "cognizant" ? { ...e, published: false } : e));
    const items = buildTimeline(hidden, careerEvolution);
    const cognizant = items.find((i) => i.id === "start-cognizant");
    expect(cognizant?.entry).toBeUndefined();
    expect(cognizant?.text).toBe("Started my software development career at Cognizant.");

    const orphan = buildTimeline(experience, [{ id: "x", year: "2020", text: "t", experienceId: "nope" }]);
    expect(orphan.find((i) => i.id === "x")?.entry).toBeUndefined();
  });

  it("keeps authored order for equal years and drops duplicate milestone ids", () => {
    const items = buildTimeline([], [
      { id: "a", year: "2026", text: "first" },
      { id: "b", year: "2026", text: "second" },
      { id: "a", year: "2026", text: "duplicate" },
    ]);
    expect(items.map((i) => i.id)).toEqual(["a", "b"]);
  });

  it("orders year keys", () => {
    expect(yearKey("Next")).toBe(Number.POSITIVE_INFINITY);
    expect(yearKey("2019")).toBe(2019);
    expect(yearKey("soon")).toBe(Number.NEGATIVE_INFINITY);
  });
});
