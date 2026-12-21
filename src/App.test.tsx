import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    expect(screen.getByText(/With 7\+ years of experience in React and JavaScript/)).toBeInTheDocument();
    // The animated number is hidden from assistive technology; the final value is always in the DOM.
    expect(screen.getAllByText("7+").length).toBeGreaterThan(0);
    expect(screen.getByText("Years of Experience")).toBeInTheDocument();
    expect(screen.getByText("IT Organisations")).toBeInTheDocument();
    expect(screen.getByText("Unique Credentials and Learning Records")).toBeInTheDocument();
    expect(screen.getByText("LinkedIn Skill Assessments Passed")).toBeInTheDocument();
    expect(screen.getByText(/Over the past 7 years/)).toBeInTheDocument();
  });

  it("uses the refined hero copy", () => {
    render(<App />);
    expect(screen.getByText("Building enterprise applications.")).toBeInTheDocument();
    expect(screen.getByText("Exploring the possibilities of AI.")).toBeInTheDocument();
    expect(screen.getByText("Open to full-time opportunities and freelance projects.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore My Work" })).toHaveAttribute("href", "#work");
  });

  it("shows the Who am I story with its five chapters and the engineering principles", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 2, name: /The person behind the code\./ })).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(5);
    expect(screen.getByRole("heading", { level: 3, name: /How I approach engineering\./ })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 4 }).map((h) => h.textContent)).toEqual(
      expect.arrayContaining(["Understand", "Simplify", "Build", "Improve"]),
    );
  });

  it("merges milestones and employment into one timeline", () => {
    render(<App />);
    const section = screen.getByRole("region", { name: /Professional/ });
    expect(within(section).getAllByRole("list")[0].tagName).toBe("OL");
    expect(within(section).getByText("Next")).toBeInTheDocument();
    expect(within(section).getByText("Completed Bachelor of Engineering.")).toBeInTheDocument();
    expect(within(section).getAllByText("Accenture in India").length).toBeGreaterThan(0);
  });

  it("shows currently exploring with a note that it is not a proficiency claim", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 3, name: "Currently exploring." })).toBeInTheDocument();
    expect(screen.getByText(/not claims of professional proficiency/)).toBeInTheDocument();
    expect(screen.getByText("CRM and ERP")).toBeInTheDocument();
  });

  it("shows both visitor cards with only the actions that are available", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Looking for an engineer?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Have a project in mind?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Experience" })).toHaveAttribute("href", "#experience");
    expect(screen.getByRole("link", { name: "View Certifications" })).toHaveAttribute("href", "#credentials");
    expect(screen.getByRole("link", { name: "Explore My Projects" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "View Services" })).toHaveAttribute("href", "#services");
    expect(screen.getByRole("link", { name: "Discuss a Project" })).toHaveAttribute("href", "#contact");
    // No resume file exists, so no resume action anywhere.
    expect(screen.queryByRole("link", { name: /Download Resume/ })).not.toBeInTheDocument();
  });

  it("preselects the freelance enquiry type when Discuss a Project is used", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);
    expect((screen.getByLabelText("Enquiry type") as HTMLSelectElement).value).toBe("");
    await user.click(screen.getByRole("link", { name: "Discuss a Project" }));
    expect((screen.getByLabelText("Enquiry type") as HTMLSelectElement).value).toBe("Freelance Website Development");
  });

  it("links the story to the project case studies", () => {
    render(<App />);
    const panel = screen.getByRole("tabpanel");
    expect(panel).toBeInTheDocument();
    // Chapter 4 holds the links; the timeline milestone for 2026 links to the same projects.
    const timelineLinks = screen.getAllByRole("link", { name: "NaviBloom" });
    expect(timelineLinks.some((a) => a.getAttribute("href") === "#project-navibloom")).toBe(true);
    expect(document.getElementById("project-navibloom")).not.toBeNull();
    expect(document.getElementById("project-rupeeleaf")).not.toBeNull();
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
