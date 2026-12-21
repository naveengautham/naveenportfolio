import { describe, expect, it } from "vitest";
import { portfolioData as data } from "./portfolioData";
import { parseYearMonth } from "../lib/dates";

const allUrls = (): string[] => [
  ...data.socialLinks.map((l) => l.url),
  data.seoMetadata.siteUrl,
  ...data.certifications.items.flatMap((c) => [c.verifyUrl, c.programmeUrl]),
  ...data.projects.items.flatMap((p) => [p.liveUrl, p.repoUrl, p.caseStudyUrl]),
].filter((u): u is string => Boolean(u));

describe("portfolio content integrity", () => {
  it("uses unique ids within each list", () => {
    for (const list of [
      data.experience,
      data.enterpriseWork.items,
      data.projects.items,
      data.certifications.items,
      data.technicalSkills.groups,
      data.achievements.items,
      data.services.items,
    ]) {
      const ids = list.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("has no duplicate certification titles per issuer", () => {
    const keys = data.certifications.items.map((c) => `${c.issuer}|${c.title}`.toLowerCase());
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("only uses valid YYYY-MM dates", () => {
    const dates = [
      data.personalInformation.careerStart,
      data.personalInformation.currentEmployerStart,
      ...data.experience.flatMap((e) => [e.start, e.end]),
      ...data.certifications.items.flatMap((c) => [c.issued, c.expires]),
    ].filter((d): d is string => Boolean(d));
    for (const date of dates) expect(() => parseYearMonth(date)).not.toThrow();
  });

  it("only uses https links", () => {
    for (const url of allUrls()) expect(url.startsWith("https://")).toBe(true);
  });

  it("keeps career start and current employer consistent with the timeline", () => {
    const first = [...data.experience].sort((a, b) => a.start.localeCompare(b.start))[0];
    const current = data.experience.find((e) => !e.end);
    expect(first.start).toBe(data.personalInformation.careerStart);
    expect(current?.start).toBe(data.personalInformation.currentEmployerStart);
  });

  it("does not invent details for entries that lack them", () => {
    const cert = (id: string) => data.certifications.items.find((c) => c.id === id)!;
    expect(cert("be10x-ai-tools-workshop").issued).toBeUndefined();
    expect(cert("cutshort-certified").verifyUrl).toBeUndefined();
    expect(cert("cutshort-certified").programmeUrl).toBeUndefined();
    // A programme page is never presented as verification.
    expect(cert("thriving-together").verifyUrl).toBeUndefined();
    expect(cert("thriving-together").programmeUrl).toBeDefined();
  });

  it("keeps unconfirmed projects and internal achievements unpublished", () => {
    const hidden = data.projects.items.filter((p) => p.published === false).map((p) => p.id);
    expect(hidden).toEqual(
      expect.arrayContaining([
        "business360",
        "expense-tracker",
        "energy-systems-website",
        "insurance-assistant",
        "baby-feed-tracker",
        "google-adk-paint-agent",
        "bigquery-ai-agent",
      ]),
    );
    expect(data.achievements.items.filter((a) => a.kind === "internal").every((a) => a.published === false)).toBe(true);
  });

  it("does not store the client name or private details", () => {
    const text = JSON.stringify(data).toLowerCase();
    expect(text).not.toContain("tecpro");
  });

  it("does not use percentage proficiency ratings", () => {
    const levels = new Set(["professional", "hands-on", "learning", "foundational", undefined]);
    for (const group of data.technicalSkills.groups)
      for (const skill of group.skills) expect(levels.has(skill.level)).toBe(true);
  });
});
