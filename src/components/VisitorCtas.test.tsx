import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VisitorCtas } from "./VisitorCtas";
import type { ResolvedCard } from "../lib/cta";

const cards: ResolvedCard[] = [
  {
    id: "one",
    heading: "Looking for an engineer?",
    description: "Explore.",
    actions: [
      { key: "1", label: "View Experience", kind: "section", href: "#experience", primary: true },
      { key: "2", label: "Download Resume", kind: "resume", href: "/resume/r.pdf", primary: false, download: true },
    ],
  },
  {
    id: "two",
    heading: "Have a project in mind?",
    description: "Let's talk.",
    actions: [
      {
        key: "3",
        label: "Discuss a Project",
        kind: "discuss",
        href: "#contact",
        primary: true,
        enquiryType: "Freelance Website Development",
      },
    ],
  },
];

describe("VisitorCtas", () => {
  it("renders each card with its actions as links", () => {
    render(<VisitorCtas cards={cards} onDiscuss={() => {}} />);
    expect(screen.getByRole("heading", { name: "Looking for an engineer?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Experience" })).toHaveAttribute("href", "#experience");
    const resume = screen.getByRole("link", { name: "Download Resume" });
    expect(resume).toHaveAttribute("href", "/resume/r.pdf");
    expect(resume).toHaveAttribute("download");
  });

  it("reports the enquiry type when Discuss a Project is used", async () => {
    const onDiscuss = vi.fn();
    const user = userEvent.setup();
    render(<VisitorCtas cards={cards} onDiscuss={onDiscuss} />);
    await user.click(screen.getByRole("link", { name: "Discuss a Project" }));
    expect(onDiscuss).toHaveBeenCalledWith("Freelance Website Development");
  });

  it("does not trigger the discuss callback for ordinary links", async () => {
    const onDiscuss = vi.fn();
    const user = userEvent.setup();
    render(<VisitorCtas cards={cards} onDiscuss={onDiscuss} />);
    await user.click(screen.getByRole("link", { name: "View Experience" }));
    expect(onDiscuss).not.toHaveBeenCalled();
  });

  it("renders nothing when there are no cards", () => {
    const { container } = render(<VisitorCtas cards={[]} onDiscuss={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
