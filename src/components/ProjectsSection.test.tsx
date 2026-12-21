import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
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
    expect(navibloom.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", "https://navibloom.vercel.app");
    expect(navibloom.queryByRole("link", { name: /GitHub/ })).not.toBeInTheDocument();
    expect(navibloom.queryByRole("link", { name: /Case study/ })).not.toBeInTheDocument();

    const agentic = within(card("Agentic AI Projects"));
    expect(agentic.getByRole("link", { name: /View GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/naveengautham/Agentic_AI",
    );
    expect(agentic.queryByRole("link", { name: /Live demo/ })).not.toBeInTheDocument();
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

  it("reveals problem, solution and features on demand", async () => {
    const user = userEvent.setup();
    setup();
    const navibloom = within(card("NaviBloom"));
    const toggle = navibloom.getByRole("button", { name: /Problem, solution and features/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(navibloom.queryByText("Vaccination tracking")).not.toBeVisible();
    await user.click(toggle);
    expect(navibloom.getByText("Vaccination tracking")).toBeVisible();
    expect(toggle).toHaveAttribute("aria-expanded", "true");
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
