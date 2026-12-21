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

  it("provides the five Who am I chapters in order", () => {
    expect(data.whoAmI.chapters.map((c) => c.title)).toEqual([
      "My Journey",
      "How I Work",
      "Why AI",
      "What I'm Building",
      "Beyond Code",
    ]);
    expect(data.whoAmI.heading).toEqual(["The person", "behind the code."]);
    for (const chapter of data.whoAmI.chapters) expect(chapter.paragraphs.length).toBeGreaterThan(0);
  });

  it("keeps the experience years dynamic in the story", () => {
    const text = JSON.stringify(data.whoAmI).toLowerCase();
    expect(text).toContain("{{experienceyears}}");
    expect(text).not.toContain("seven years");
  });

  it("links the story only to projects that exist in the data", () => {
    const ids = new Set(data.projects.items.map((p) => p.id));
    const used = [...JSON.stringify([data.whoAmI, data.careerEvolution]).matchAll(/project:([\w-]+)/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(0);
    for (const id of used) expect(ids.has(id)).toBe(true);
  });

  it("does not disclose family names, financial amounts or medical details in the story", () => {
    const story = JSON.stringify([data.whoAmI, data.projects.items]);
    expect(story).not.toMatch(/[₹$€£]\s?\d/); // no currency amounts
    expect(story).not.toMatch(/\b(lakh|crore)\b/i);
    expect(story).not.toMatch(/\b(wife|son|daughter)\s+[A-Z][a-z]+/); // no named relatives
    expect(story).not.toMatch(/\b\d+(\.\d+)?\s?(kg|cm)\b/i); // no growth measurements
  });

  it("has four principles, the eight career milestones and seven exploration areas", () => {
    expect(data.engineeringPhilosophy.principles.map((p) => p.title)).toEqual([
      "Understand",
      "Simplify",
      "Build",
      "Improve",
    ]);
    expect(data.careerEvolution).toHaveLength(8);
    expect(data.learningJourney.exploring?.items.map((i) => i.title)).toEqual([
      "Google ADK",
      "Model Context Protocol",
      "Retrieval-Augmented Generation",
      "LangGraph",
      "Python",
      "Kiro",
      "CRM and ERP",
    ]);
  });

  it("only references experience entries and years that exist", () => {
    const ids = new Set(data.experience.map((e) => e.id));
    for (const m of data.careerEvolution) {
      if (m.experienceId) expect(ids.has(m.experienceId)).toBe(true);
      expect(m.year === "Next" || /^\d{4}$/.test(m.year)).toBe(true);
    }
  });

  it("keeps the milestone claims consistent with the credential records", () => {
    const issued = (id: string) => data.certifications.items.find((c) => c.id === id)?.issued?.slice(0, 4);
    expect(issued("google-generative-ai-leader")).toBe("2025");
    expect(issued("github-copilot")).toBe("2025");
    expect(issued("ai-generalist")).toBe("2026");
    expect(issued("google-adk")).toBe("2026");
  });

  it("keeps existing project publication settings and does not invent challenges or lessons", () => {
    const published = data.projects.items.filter((p) => p.published !== false).map((p) => p.id);
    expect(published).toEqual(["navibloom", "rupeeleaf", "agentic-ai-projects"]);
    for (const p of data.projects.items) {
      expect(p.challenges).toBeUndefined();
      expect(p.lessons).toBeUndefined();
    }
  });

  it("defines both visitor cards with the requested actions", () => {
    expect(data.visitorCards.map((c) => c.heading)).toEqual(["Looking for an engineer?", "Have a project in mind?"]);
    expect(data.visitorCards[1].actions.find((a) => a.kind === "discuss")?.enquiryType).toBe(
      "Freelance Website Development",
    );
    expect(data.contact.enquiryTypes).toContain("Freelance Website Development");
  });
});
