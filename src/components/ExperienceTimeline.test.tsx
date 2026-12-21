import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { portfolioData as data } from "../data/portfolioData";

const NOW = new Date(2026, 11, 21);
const targets = { projects: new Set(["navibloom", "rupeeleaf"]), sections: new Set<string>() };

function setup(overrides: Partial<React.ComponentProps<typeof ExperienceTimeline>> = {}) {
  return render(
    <ExperienceTimeline
      id="experience"
      number="02"
      entries={data.experience}
      milestones={data.careerEvolution}
      heading={data.experienceSection.heading}
      description="d"
      education={data.education}
      targets={targets}
      now={NOW}
      {...overrides}
    />,
  );
}

describe("ExperienceTimeline", () => {
  it("is one ordered list, newest first, from Next down to the degree", () => {
    setup();
    const lists = screen.getAllByRole("list").filter((l) => l.tagName === "OL");
    const timeline = lists[0];
    const years = within(timeline)
      .getAllByText(/^(Next|\d{4})$/)
      .map((e) => e.textContent);
    expect(years).toEqual(["Next", "2026", "2026", "2025", "2022", "2021", "2019", "2018"]);
  });

  it("shows each company card under its milestone, with the current role expanded", () => {
    setup();
    const companies = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(companies.slice(0, 3)).toEqual(["Accenture in India", "Tata Consultancy Services", "Cognizant"]);
    expect(screen.getByRole("button", { name: /Hide responsibilities/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByText("Current")).toHaveLength(1);
    expect(screen.getByText("Joined Accenture.")).toBeInTheDocument();
  });

  it("does not repeat a company as a second timeline", () => {
    setup();
    expect(screen.getAllByRole("heading", { name: "Cognizant" })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { name: "Accenture in India" })).toHaveLength(1);
  });

  it("links project names in milestones to the case studies", () => {
    setup();
    expect(screen.getByRole("link", { name: "NaviBloom" })).toHaveAttribute("href", "#project-navibloom");
    expect(screen.getByRole("link", { name: "RupeeLeaf" })).toHaveAttribute("href", "#project-rupeeleaf");
  });

  it("falls back to plain text when a project is not published", () => {
    setup({ targets: { projects: new Set(), sections: new Set() } });
    expect(screen.queryByRole("link", { name: "NaviBloom" })).not.toBeInTheDocument();
    expect(screen.getByText(/NaviBloom/)).toBeInTheDocument();
  });

  it("keeps the full timeline readable without milestones", () => {
    setup({ milestones: [] });
    const companies = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(companies.slice(0, 3)).toEqual(["Accenture in India", "Tata Consultancy Services", "Cognizant"]);
  });

  it("keeps the education details below the timeline", () => {
    setup();
    expect(screen.getByText("Valliammai Engineering College")).toBeInTheDocument();
  });
});
