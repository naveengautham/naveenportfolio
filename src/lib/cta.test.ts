import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import { resolveVisitorCards } from "./cta";
import type { SectionId } from "../types/portfolio";

const ALL: SectionId[] = ["about", "experience", "work", "projects", "skills", "credentials", "learning", "achievements", "services", "contact"];
const base = { enquiryTypes: portfolioData.contact.enquiryTypes };

const labels = (sections: SectionId[], resumeUrl?: string) =>
  resolveVisitorCards(portfolioData.visitorCards, { ...base, sections: new Set(sections), resumeUrl }).map((card) =>
    card.actions.map((a) => a.label),
  );

describe("visitor cards", () => {
  it("shows every action when everything is available", () => {
    expect(labels(ALL, "/resume/r.pdf")).toEqual([
      ["View Experience", "View Certifications", "Download Resume"],
      ["Explore My Projects", "View Services", "Discuss a Project"],
    ]);
  });

  it("hides the resume action until a resume exists", () => {
    expect(labels(ALL)[0]).toEqual(["View Experience", "View Certifications"]);
  });

  it("hides actions whose section is not shown", () => {
    expect(labels(ALL.filter((s) => s !== "services" && s !== "credentials"), "/r.pdf")).toEqual([
      ["View Experience", "Download Resume"],
      ["Explore My Projects", "Discuss a Project"],
    ]);
  });

  it("drops a card that has no actions left", () => {
    const only = resolveVisitorCards(portfolioData.visitorCards, { ...base, sections: new Set<SectionId>() });
    expect(only).toEqual([]);
  });

  it("promotes the first action when the main one is hidden", () => {
    const [hiring] = resolveVisitorCards(portfolioData.visitorCards, {
      ...base,
      sections: new Set<SectionId>(["credentials"]),
    });
    expect(hiring.actions).toHaveLength(1);
    expect(hiring.actions[0].primary).toBe(true);
  });

  it("preselects the enquiry type only when the form offers it", () => {
    const cards = (types: string[]) =>
      resolveVisitorCards(portfolioData.visitorCards, { sections: new Set(ALL), enquiryTypes: types });
    const discuss = (types: string[]) => cards(types)[1].actions.find((a) => a.kind === "discuss")!;
    expect(discuss(["Freelance Website Development"]).enquiryType).toBe("Freelance Website Development");
    expect(discuss(["Other"]).enquiryType).toBeUndefined();
    expect(discuss(["Other"]).href).toBe("#contact"); // still navigates to the form
  });

  it("marks the resume action as a download", () => {
    const resume = resolveVisitorCards(portfolioData.visitorCards, {
      ...base,
      sections: new Set(ALL),
      resumeUrl: "/resume/r.pdf",
    })[0].actions.find((a) => a.kind === "resume")!;
    expect(resume).toMatchObject({ href: "/resume/r.pdf", download: true });
  });
});
