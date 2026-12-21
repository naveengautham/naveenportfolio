import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "./Header";

const primary = [
  { label: "About", sectionId: "about" as const },
  { label: "Contact", sectionId: "contact" as const },
];
const more = [{ label: "Learning", sectionId: "learning" as const }];

function setup() {
  return render(<Header initials="NU" fullName="Naveen Udayakumar" primary={primary} more={more} />);
}

describe("Header", () => {
  it("shows the logo initials; the accessible name starts with the visible text (WCAG 2.5.3)", () => {
    setup();
    expect(screen.getByRole("link", { name: "NU, Naveen Udayakumar, back to top" })).toHaveTextContent("NU");
  });

  it("opens the mobile menu, then closes it with Escape and returns focus to the button", async () => {
    const user = userEvent.setup();
    setup();
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    const closeToggle = screen.getByRole("button", { name: "Close menu" });
    expect(closeToggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("link", { name: "Learning" }).length).toBeGreaterThan(0);

    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu after choosing a link", async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const links = screen.getAllByRole("link", { name: "Contact" });
    await user.click(links[links.length - 1]);
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });

  it("groups secondary sections under a More menu that closes on Escape", async () => {
    const user = userEvent.setup();
    setup();
    const more = screen.getByRole("button", { name: /More/ });
    expect(more).toHaveAttribute("aria-expanded", "false");
    await user.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(more).toHaveAttribute("aria-expanded", "false");
    expect(more).toHaveFocus();
  });

  it("omits the More menu when there are no secondary sections", () => {
    render(<Header initials="NU" fullName="N U" primary={primary} more={[]} />);
    expect(screen.queryByRole("button", { name: /More/ })).not.toBeInTheDocument();
  });
});
