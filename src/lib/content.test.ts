import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import {
  countOrganisations,
  displayUrl,
  getInitials,
  getStats,
  getTokens,
  interpolate,
  publishedUnique,
  sortExperience,
} from "./content";
import { buildNavigation, buildSections } from "./sections";
import type { ExperienceEntry, PortfolioData } from "../types/portfolio";

const NOW = new Date(2026, 11, 21);

describe("content helpers", () => {
  it("replaces known tokens and leaves unknown ones", () => {
    const tokens = getTokens(portfolioData, NOW);
    expect(tokens).toEqual({ experienceYears: 7, organisationCount: 3 });
    expect(interpolate("{{experienceYears}}+ years at {{organisationCount}} firms", tokens)).toBe(
      "7+ years at 3 firms",
    );
    expect(interpolate("{{unknown}}", tokens)).toBe("{{unknown}}");
  });

  it("derives the About statistics from the data", () => {
    const stats = getStats(portfolioData, NOW);
    expect(stats.map((s) => [s.id, s.value])).toEqual([
      ["years", "7+"],
      ["organisations", "3"],
      ["credentials", "16"],
      ["assessments", "2"],
    ]);
  });

  it("updates the statistics when the date moves on", () => {
    expect(getStats(portfolioData, new Date(2027, 2, 1))[0].value).toBe("8+");
  });

  it("hides a statistic that is zero", () => {
    const data: PortfolioData = {
      ...portfolioData,
      achievements: { ...portfolioData.achievements, items: [] },
    };
    expect(getStats(data, NOW).some((s) => s.id === "assessments")).toBe(false);
  });

  it("counts a company once even if it has several entries", () => {
    const entry = portfolioData.experience[2];
    const duplicate: ExperienceEntry = { ...entry, id: "cognizant-react", designation: "React Developer" };
    expect(countOrganisations([...portfolioData.experience, duplicate])).toBe(3);
  });

  it("sorts experience newest first", () => {
    const ids = sortExperience(portfolioData.experience).map((e) => e.id);
    expect(ids).toEqual(["accenture", "tata-consultancy-services", "cognizant"]);
  });

  it("drops unpublished and duplicate ids", () => {
    const list = [
      { id: "a" },
      { id: "a" },
      { id: "b", published: false },
      { id: "c", published: true },
    ];
    expect(publishedUnique(list).map((x) => x.id)).toEqual(["a", "c"]);
  });

  it("builds initials and display URLs", () => {
    expect(getInitials("Naveen Udayakumar")).toBe("NU");
    expect(getInitials("Cher")).toBe("C");
    expect(displayUrl("https://www.linkedin.com/in/x/")).toBe("linkedin.com/in/x");
  });

  it("numbers sections in order and closes gaps when one is empty", () => {
    const all = buildSections(portfolioData);
    expect(all.map((s) => s.number)).toEqual(all.map((_, i) => String(i + 1).padStart(2, "0")));

    const noServices: PortfolioData = {
      ...portfolioData,
      services: { ...portfolioData.services, items: [] },
    };
    const reduced = buildSections(noServices);
    expect(reduced.some((s) => s.id === "services")).toBe(false);
    expect(reduced.at(-1)?.number).toBe(String(all.length - 1).padStart(2, "0"));
    expect(buildNavigation(noServices, reduced).more.some((i) => i.sectionId === "services")).toBe(false);
  });
});
