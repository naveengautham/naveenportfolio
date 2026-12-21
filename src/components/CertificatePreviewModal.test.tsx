import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CertificatePreviewModal } from "./CertificatePreviewModal";

function Harness({ kind = "image", verifyUrl }: { kind?: "image" | "pdf"; verifyUrl?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open preview</button>
      {open && (
        <CertificatePreviewModal
          title="Generative AI Leader"
          issuer="Google"
          file={{ url: kind === "pdf" ? "/certificates/x.pdf" : "/certificates/x.png", kind }}
          verifyUrl={verifyUrl}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

describe("CertificatePreviewModal", () => {
  it("is a labelled modal dialog and moves focus to Close", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));

    const dialog = screen.getByRole("dialog", { name: "Generative AI Leader" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "Close certificate preview" })).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes on Escape, restores focus to the opener and unlocks scrolling", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const opener = screen.getByRole("button", { name: "Open preview" });
    await user.click(opener);
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("closes with the Close button and on a backdrop click", async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));
    await user.click(screen.getByRole("button", { name: "Close certificate preview" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open preview" }));
    const backdrop = container.querySelector(".fixed") as HTMLElement;
    await user.pointer({ keys: "[MouseLeft]", target: backdrop });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps Tab and Shift+Tab inside the dialog", async () => {
    const user = userEvent.setup();
    render(<Harness verifyUrl="https://example.com/verify" />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));

    const dialog = screen.getByRole("dialog");
    const stops = new Set<Element | null>();
    for (let i = 0; i < 12; i++) {
      await user.tab();
      stops.add(document.activeElement);
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
    await user.tab({ shift: true });
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(stops.size).toBeGreaterThan(3);
  });

  it("zooms images within limits", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));

    expect(screen.getByRole("button", { name: "Zoom out" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("status")).toHaveTextContent("125%");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("100%");
    for (let i = 0; i < 12; i++) {
      const zoomIn = screen.getByRole("button", { name: "Zoom in" });
      if (!(zoomIn as HTMLButtonElement).disabled) await user.click(zoomIn);
    }
    expect(screen.getByRole("status")).toHaveTextContent("300%");
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled();
  });

  it("shows PDFs in an object element without zoom, with download and new-tab links", async () => {
    const user = userEvent.setup();
    const { container } = render(<Harness kind="pdf" />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));

    expect(container.querySelector("object[type='application/pdf']")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Zoom in" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download" })).toHaveAttribute("href", "/certificates/x.pdf");
    const newTab = screen.getByRole("link", { name: /Open in new tab/ });
    expect(newTab).toHaveAttribute("target", "_blank");
    expect(newTab).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("only shows the verify button when a verification URL exists", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));
    expect(screen.queryByRole("link", { name: /Verify credential/ })).not.toBeInTheDocument();
    unmount();

    render(<Harness verifyUrl="https://example.com/verify" />);
    await user.click(screen.getByRole("button", { name: "Open preview" }));
    expect(screen.getByRole("link", { name: /Verify credential/ })).toHaveAttribute("href", "https://example.com/verify");
  });

  it("calls onClose when Escape is pressed with focus anywhere", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(
      <CertificatePreviewModal
        title="T"
        issuer="I"
        file={{ url: "/c.png", kind: "image" }}
        onClose={onClose}
      />,
    );
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});
