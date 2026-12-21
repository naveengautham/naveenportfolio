import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { portfolioData } from "./data/portfolioData";

describe("App", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 21));
  });
  afterEach(() => vi.useRealTimers());

  it("renders one h1 and a skip link to the main landmark", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Naveen Udayakumar");
    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main");
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });

  it("renders every section from the data, in order, with each nav target present", () => {
    const { container } = render(<App />);
    const ids = ["about", "experience", "work", "projects", "skills", "credentials", "learning", "achievements", "services", "contact"];
    const found = Array.from(container.querySelectorAll("main section[id]")).map((s) => s.id);
    expect(found).toEqual(ids);

    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const link of within(nav).getAllByRole("link")) {
      const href = link.getAttribute("href")!;
      if (href.startsWith("#") && href !== "#top") expect(container.querySelector(href)).not.toBeNull();
    }
  });

  it("calculates experience from the date instead of hard-coding it", () => {
    render(<App />);
    expect(screen.getByText(/I bring 7\+ years of experience/)).toBeInTheDocument();
    expect(screen.getByText("7+")).toBeInTheDocument();
    expect(screen.getByText("Years of Experience")).toBeInTheDocument();
    expect(screen.getByText("IT Organisations")).toBeInTheDocument();
    expect(screen.getByText("Unique Credentials and Learning Records")).toBeInTheDocument();
    expect(screen.getByText("LinkedIn Skill Assessments Passed")).toBeInTheDocument();
  });

  it("hides resume buttons while the resume file does not exist", () => {
    render(<App />);
    expect(screen.queryByText("Download Resume")).not.toBeInTheDocument();
  });

  it("shows the experience timeline newest first with one current role", () => {
    render(<App />);
    const section = screen.getByRole("region", { name: /Professional/ });
    const companies = within(section).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(companies.slice(0, 3)).toEqual(["Accenture in India", "Tata Consultancy Services", "Cognizant"]);
    expect(within(section).getAllByText("Current")).toHaveLength(1);
    expect(within(section).getAllByText("Sep 2022").length).toBeGreaterThan(0); // Accenture start, TCS end
    expect(within(section).getByText(/4 yrs 3 mos/)).toBeInTheDocument();
  });

  it("does not render unpublished content", () => {
    render(<App />);
    expect(screen.queryByText("Business360")).not.toBeInTheDocument();
    expect(screen.queryByText(/LLM P3\+/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Secure Behavior/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Tecpro/i)).not.toBeInTheDocument();
  });

  it("uses only safe external link attributes", () => {
    const { container } = render(<App />);
    for (const a of container.querySelectorAll<HTMLAnchorElement>("a[target='_blank']")) {
      expect(a.rel).toContain("noopener");
      expect(a.rel).toContain("noreferrer");
    }
  });

  it("gives every image alternative text and lazy loading", () => {
    const { container } = render(<App />);
    for (const img of container.querySelectorAll("img")) {
      expect(img).toHaveAttribute("alt");
      expect(img).toHaveAttribute("loading", "lazy");
    }
  });

  it("keeps the section count aligned with the data", () => {
    expect(portfolioData.experience.filter((e) => e.published !== false)).toHaveLength(3);
  });
});
