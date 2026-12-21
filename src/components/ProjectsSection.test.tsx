import { describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectsSection } from "./ProjectsSection";
import { portfolioData } from "../data/portfolioData";

const base = portfolioData.projects;

function setup(files: string[] = []) {
  return render(
    <ProjectsSection
      id="projects"
      number="04"
      heading={base.heading}
      description={base.description}
      items={base.items}
      assetFiles={files}
    />,
  );
}

const card = (title: string) =>
  screen.getAllByRole("article").find((a) => within(a).queryByRole("heading", { name: title }))!;

describe("ProjectsSection", () => {
  it("shows only published projects, featured first", () => {
    setup();
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(["NaviBloom", "RupeeLeaf", "Agentic AI Projects"]);
    expect(screen.queryByText("Business360")).not.toBeInTheDocument();
  });

  it("offers filters only for categories that have projects", () => {
    setup();
    const names = within(screen.getByRole("group", { name: /Filter projects/ }))
      .getAllByRole("button")
      .map((b) => b.textContent);
    expect(names).toEqual(["All Projects", "AI Applications", "Healthcare", "Finance", "AI Agents"]);
  });

  it("filters by category", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "Healthcare" }));
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["NaviBloom"]);
    await user.click(screen.getByRole("button", { name: "All Projects" }));
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });

  it("renders link buttons only for URLs that exist", () => {
    setup();
    const navibloom = within(card("NaviBloom"));
    expect(navibloom.getByRole("link", { name: /Live application/ })).toHaveAttribute(
      "href",
      "https://navibloom.vercel.app",
    );
    expect(navibloom.queryByRole("link", { name: /GitHub/ })).not.toBeInTheDocument();
    expect(navibloom.queryByRole("link", { name: /Full write-up/ })).not.toBeInTheDocument();

    const agentic = within(card("Agentic AI Projects"));
    expect(agentic.getByRole("link", { name: /View GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/naveengautham/Agentic_AI",
    );
    expect(agentic.queryByRole("link", { name: /Live application/ })).not.toBeInTheDocument();
  });

  it("tells each project as a problem first", () => {
    setup();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Real problems.");
    expect(within(card("NaviBloom")).getAllByText("The problem").length).toBeGreaterThan(0);
    expect(
      within(card("NaviBloom")).getByText("Managing baby healthcare and vaccination records across multiple sources."),
    ).toBeInTheDocument();
    expect(
      within(card("RupeeLeaf")).getByText("Understanding income tax across multiple sources of income and investments."),
    ).toBeInTheDocument();
    // The learning project states a learning objective instead of a problem.
    expect(within(card("Agentic AI Projects")).getByText("Learning objective")).toBeInTheDocument();
    expect(
      within(card("Agentic AI Projects")).getByText("Exploring collaboration between multiple AI agents."),
    ).toBeInTheDocument();
  });

  it("shows status labels only when a status is set", () => {
    setup();
    expect(within(card("NaviBloom")).getByText("Live")).toBeInTheDocument();
    expect(within(card("Agentic AI Projects")).getByText("Learning Project")).toBeInTheDocument();
    for (const label of ["Live", "Completed", "Prototype", "In Development", "Learning Project"])
      expect(within(card("RupeeLeaf")).queryByText(label)).not.toBeInTheDocument();
  });

  it("renders a screenshot only when the file exists", () => {
    const { container, unmount } = setup();
    expect(container.querySelectorAll("img")).toHaveLength(0);
    unmount();

    const withShot = setup(["projects/navibloom.webp"]);
    const images = withShot.container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("loading", "lazy");
  });

  it("expands a case study with a labelled toggle and keeps collapsed content inert", async () => {
    const user = userEvent.setup();
    const { container } = setup();
    const navibloom = within(card("NaviBloom"));
    const toggle = navibloom.getByRole("button", { name: /Read the case study/ });
    const panel = container.querySelector(`#${CSS.escape(toggle.getAttribute("aria-controls")!)}`)!;

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("inert");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("inert");
    expect(navibloom.getByRole("button", { name: /Close case study/ })).toBe(toggle);

    // Blocks that exist for NaviBloom
    for (const label of ["The problem", "My motivation", "The solution", "My contribution", "Key features"]) {
      expect(within(panel as HTMLElement).getByText(label)).toBeInTheDocument();
    }
    expect(within(panel as HTMLElement).getByText("Vaccination tracking")).toBeInTheDocument();
    // Blocks without data are not rendered: no invented challenges, lessons or technology.
    for (const label of ["Technical challenges", "Lessons learned", "Technology"]) {
      expect(within(panel as HTMLElement).queryByText(label)).not.toBeInTheDocument();
    }
  });

  it("opens the case study named in the URL hash and clears a category filter", async () => {
    const user = userEvent.setup();
    window.location.hash = "";
    setup();
    await user.click(screen.getByRole("button", { name: "Finance" }));
    expect(screen.queryByRole("heading", { name: "NaviBloom" })).not.toBeInTheDocument();

    window.location.hash = "#project-navibloom";
    await waitFor(() => expect(screen.getByRole("heading", { name: "NaviBloom" })).toBeInTheDocument());
    expect(within(card("NaviBloom")).getByRole("button", { name: /Close case study/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    window.location.hash = "";
  });

  it("gives every project an anchor that story links can target", () => {
    setup();
    for (const id of ["navibloom", "rupeeleaf", "agentic-ai-projects"]) {
      expect(document.getElementById(`project-${id}`)).not.toBeNull();
    }
  });

  it("does not render a details toggle when a project has no details", () => {
    render(
      <ProjectsSection
        id="projects"
        number="04"
        heading={["A"]}
        description="d"
        items={[{ id: "x", title: "Bare", categories: ["Experiments"], description: "Just text" }]}
        assetFiles={[]}
      />,
    );
    expect(screen.queryByRole("button", { name: /Problem/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
