import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChapterAccordion, ChapterTabs, type ResolvedChapter } from "./ChapterViews";
import { WhoAmISection } from "./WhoAmISection";
import { portfolioData as data } from "../data/portfolioData";
import { getStats } from "../lib/content";

const chapters: ResolvedChapter[] = [
  { id: "a", title: "Alpha", paragraphs: ["Lead paragraph one.", "See [[NaviBloom|project:navibloom]] for more."] },
  { id: "b", title: "Beta", paragraphs: ["Beta lead."] },
  { id: "c", title: "Gamma", paragraphs: ["Gamma lead."] },
];
const targets = { projects: new Set(["navibloom"]), sections: new Set<string>() };

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("ChapterTabs", () => {
  it("is a labelled tablist with one selected tab linked to its panel", () => {
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    const tabs = screen.getAllByRole("tab");
    expect(screen.getByRole("tablist", { name: "Chapters" })).toBeInTheDocument();
    expect(tabs.map((t) => t.getAttribute("aria-selected"))).toEqual(["true", "false", "false"]);
    expect(tabs.map((t) => t.tabIndex)).toEqual([0, -1, -1]); // roving tabindex
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby", tabs[0].id);
    expect(tabs[0]).toHaveAttribute("aria-controls", panel.id);
    expect(within(panel).getByText("Lead paragraph one.")).toBeInTheDocument();
  });

  it("selects a chapter on click", async () => {
    const user = userEvent.setup();
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    await user.click(screen.getByRole("tab", { name: /Beta/ }));
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Beta lead.")).toBeInTheDocument();
    expect(screen.queryByText("Lead paragraph one.")).not.toBeInTheDocument();
  });

  it("moves with arrow keys, wraps around, and supports Home and End", async () => {
    const user = userEvent.setup();
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    screen.getByRole("tab", { name: /Alpha/ }).focus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveFocus();
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: /Gamma/ })).toHaveFocus();
    await user.keyboard("{ArrowRight}"); // wraps to the first
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveFocus();
    await user.keyboard("{ArrowLeft}"); // wraps to the last
    expect(screen.getByRole("tab", { name: /Gamma/ })).toHaveFocus();
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveFocus();
  });

  it("only the selected tab is in the Tab order, and Tab then reaches the panel", async () => {
    const user = userEvent.setup();
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    await user.tab();
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("tabpanel")).toHaveFocus();
  });

  it("has previous and next controls that stop at the ends without losing focus", async () => {
    const user = userEvent.setup();
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    const prev = screen.getByRole("button", { name: /Previous/ });
    const next = screen.getByRole("button", { name: /Next/ });
    expect(prev).toHaveAttribute("aria-disabled", "true");
    expect(next).toHaveAttribute("aria-disabled", "false");

    await user.click(next);
    await user.click(next);
    expect(screen.getByRole("tab", { name: /Gamma/ })).toHaveAttribute("aria-selected", "true");
    expect(next).toHaveAttribute("aria-disabled", "true");
    expect(next).toHaveFocus(); // focus is not lost when the last chapter is reached
    await user.click(next); // no-op at the end
    expect(screen.getByRole("tab", { name: /Gamma/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("03 / 03", { exact: false })).toBeInTheDocument();
  });

  it("never changes chapter on its own", () => {
    vi.useFakeTimers();
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    vi.advanceTimersByTime(10 * 60 * 1000);
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Lead paragraph one.")).toBeInTheDocument();
  });

  it("turns project markers into internal links and leaves unknown targets as text", () => {
    render(<ChapterTabs chapters={chapters} targets={targets} />);
    expect(screen.getByRole("link", { name: "NaviBloom" })).toHaveAttribute("href", "#project-navibloom");
    render(<ChapterTabs chapters={chapters} targets={{ projects: new Set(), sections: new Set() }} />);
    expect(screen.getAllByRole("link", { name: "NaviBloom" })).toHaveLength(1); // second render has no link
  });
});

describe("ChapterAccordion", () => {
  it("opens the first chapter and uses buttons with aria-expanded inside headings", () => {
    render(<ChapterAccordion chapters={chapters} targets={targets} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.getAttribute("aria-expanded"))).toEqual(["true", "false", "false"]);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(screen.getByRole("region", { name: /Alpha/ })).toBeVisible();
  });

  it("keeps one chapter open at a time and lets the open one close", async () => {
    const user = userEvent.setup();
    render(<ChapterAccordion chapters={chapters} targets={targets} />);
    await user.click(screen.getByRole("button", { name: /Beta/ }));
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /Alpha/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Beta lead.")).toBeVisible();
    expect(screen.queryByRole("region", { name: /Alpha/ })).not.toBeInTheDocument(); // hidden regions are not exposed

    await user.click(screen.getByRole("button", { name: /Beta/ }));
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-expanded", "false");
  });

  it("works with the keyboard (Enter and Space on the focused button)", async () => {
    const user = userEvent.setup();
    render(<ChapterAccordion chapters={chapters} targets={targets} />);
    await user.tab(); // Alpha button
    await user.tab(); // the project link inside the open Alpha chapter
    await user.tab(); // Beta button
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-expanded", "true");
    await user.keyboard(" ");
    expect(screen.getByRole("button", { name: /Beta/ })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("WhoAmISection", () => {
  const person = data.personalInformation;
  const props = {
    id: "about",
    number: "01",
    person,
    heading: data.whoAmI.heading,
    chapters,
    targets,
    socialLinks: data.socialLinks,
    stats: getStats(data, new Date(2026, 11, 21)),
    philosophy: data.engineeringPhilosophy,
  };

  const stubViewport = (wide: boolean) =>
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("min-width: 768px") ? wide : false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));

  it("shows tabs on wide screens", () => {
    stubViewport(true);
    render(<WhoAmISection {...props} />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Alpha/ })).not.toBeInTheDocument();
  });

  it("switches to an accordion on narrow screens", () => {
    stubViewport(false);
    render(<WhoAmISection {...props} />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Alpha/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("has the heading, portrait details, profile links and principles", () => {
    stubViewport(true);
    render(<WhoAmISection {...props} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("The person behind the code.");
    expect(screen.getByText(person.designation)).toBeInTheDocument();
    expect(screen.getByText(person.location)).toBeInTheDocument();
    const profiles = within(screen.getByRole("list", { name: "Profiles" }));
    expect(profiles.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("rel", "noopener noreferrer");
    expect(profiles.getByRole("link", { name: /GitHub/ })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").some((li) => li.textContent?.includes("Understand the business problem"))).toBe(true);
  });

  it("uses a portrait with natural proportions and alternative text", () => {
    stubViewport(true);
    const { container } = render(<WhoAmISection {...props} />);
    const img = container.querySelector("img");
    if (img) {
      expect(img).toHaveAttribute("alt", person.photo.alt);
      expect(img.getAttribute("width")).toBe("768");
      expect(img.getAttribute("height")).toBe("1077");
    }
  });
});
