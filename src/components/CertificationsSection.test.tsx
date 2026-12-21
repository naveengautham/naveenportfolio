import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CertificationsSection } from "./CertificationsSection";
import { portfolioData } from "../data/portfolioData";
import type { Certification } from "../types/portfolio";

const NOW = new Date(2026, 11, 21);
const base = portfolioData.certifications;

function setup(opts: { files?: string[]; items?: Certification[]; now?: Date } = {}) {
  return render(
    <CertificationsSection
      id="credentials"
      number="06"
      heading={base.heading}
      description={base.description}
      items={opts.items ?? base.items}
      now={opts.now ?? NOW}
      assetFiles={opts.files ?? []}
    />,
  );
}

const cards = () => screen.getAllByRole("heading", { level: 3 });

describe("CertificationsSection", () => {
  it("starts with the six featured credentials and a labelled toggle", () => {
    setup();
    expect(cards()).toHaveLength(6);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Continuous learning.");
    expect(screen.getByText("Showing 6 of 16 credentials")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "View All Credentials (16)" })).toHaveAttribute("aria-expanded", "false");
  });

  it("expands to all 16 and collapses again", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "View All Credentials (16)" }));
    expect(cards()).toHaveLength(16);
    const toggle = screen.getByRole("button", { name: "Show Featured Only" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.click(toggle);
    expect(cards()).toHaveLength(6);
  });

  it("filters by category, marks the active filter and hides the toggle", async () => {
    const user = userEvent.setup();
    setup();
    const agentic = screen.getByRole("button", { name: "Agentic AI" });
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    await user.click(agentic);

    expect(agentic).toHaveAttribute("aria-pressed", "true");
    expect(cards().map((h) => h.textContent)).toEqual(
      expect.arrayContaining(["Deploy an Agent with Agent Development Kit (ADK)", "Gen AI-Agents"]),
    );
    expect(cards()).toHaveLength(2);
    expect(screen.queryByRole("button", { name: /View All Credentials/ })).not.toBeInTheDocument();
  });

  it("renders optional elements only when the data exists", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "Professional Development" }));
    const [first, second] = screen.getAllByRole("article");
    // Order is featured, then dated, then undated: Cutshort (2021) before Thriving Together (undated).
    const cutshort = within(first);
    const thriving = within(second);

    expect(cutshort.getByRole("heading", { name: "Cutshort Certified" })).toBeInTheDocument();
    expect(cutshort.queryByRole("link")).not.toBeInTheDocument(); // no verification URL
    expect(cutshort.queryByText("ID")).not.toBeInTheDocument();
    expect(thriving.queryByText("Issued")).not.toBeInTheDocument();
    expect(thriving.getByRole("link", { name: /View programme/ })).toHaveAttribute(
      "href",
      "https://thriveglobal.com/products/learn-programs",
    );
    expect(thriving.queryByRole("link", { name: /Verify credential/ })).not.toBeInTheDocument();
  });

  it("shows View and Download only for credentials that have a certificate file", () => {
    setup({ files: ["certificates/google-adk.pdf"] });
    expect(screen.getAllByRole("button", { name: /View certificate/ })).toHaveLength(1);
    expect(screen.getAllByRole("link", { name: /Download/ })).toHaveLength(1);
    expect(screen.getAllByRole("link", { name: /Verify credential/ })).toHaveLength(6);
  });

  it("shows no certificate buttons when no files exist", () => {
    setup();
    expect(screen.queryByRole("button", { name: /View certificate/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Download/ })).not.toBeInTheDocument();
  });

  it("uses a thumbnail only when an image exists", () => {
    const { container } = setup({ files: ["certificates/google-adk-thumb.webp"] });
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("loading", "lazy");
    expect(images[0]).toHaveAttribute("src", "/certificates/google-adk-thumb.webp");
  });

  it("labels expiry from the current date and never shows an expired badge as valid", () => {
    const { unmount } = setup();
    expect(screen.getAllByText("Valid until").length).toBeGreaterThan(0);
    unmount();

    setup({ now: new Date(2032, 0, 15) }); // after Oct 2031, so ADK has expired
    const adk = screen
      .getAllByRole("article")
      .find((a) => within(a).queryByText("Deploy an Agent with Agent Development Kit (ADK)"))!;
    expect(within(adk).getByText("Expired")).toBeInTheDocument();
    expect(within(adk).queryByText("Valid until")).not.toBeInTheDocument();
  });

  it("opens the preview for a credential with a file, then restores focus on Escape", async () => {
    const user = userEvent.setup();
    setup({ files: ["certificates/google-adk.pdf"] });
    const open = screen.getByRole("button", { name: /View certificate/ });
    await user.click(open);
    expect(screen.getByRole("dialog", { name: /Deploy an Agent/ })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(open).toHaveFocus();
  });

  it("opens external links safely", () => {
    setup();
    for (const link of screen.getAllByRole("link", { name: /Verify credential/ })) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
