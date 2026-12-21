import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "./ContactForm";

const TYPES = ["Full-time Opportunity", "Other"];
const fetchMock = vi.fn();

function response(status: number, body: unknown) {
  return Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) });
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Asha");
  await user.type(screen.getByLabelText("Email"), "asha@example.com");
  await user.selectOptions(screen.getByLabelText("Enquiry type"), "Other");
  await user.type(screen.getByLabelText("Message"), "I would like to discuss a project.");
}

describe("ContactForm", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });
  afterEach(() => vi.unstubAllGlobals());

  it("shows accessible errors, focuses the first invalid field and does not send", async () => {
    const user = userEvent.setup();
    render(<ContactForm enquiryTypes={TYPES} fallbackEmail="me@example.com" />);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));

    const name = screen.getByLabelText("Name");
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Enter your name.");
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("Enter your email address.");
    expect(screen.getByLabelText("Enquiry type")).toHaveAccessibleDescription("Choose the type of enquiry.");
    expect(screen.getByLabelText("Message")).toHaveAccessibleDescription("Enter a message.");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an invalid email and clears the error once the field is edited", async () => {
    const user = userEvent.setup();
    render(<ContactForm enquiryTypes={TYPES} />);
    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    expect(screen.getByText(/valid email address/)).toBeInTheDocument();

    await user.type(screen.getByLabelText("Email"), "x");
    expect(screen.queryByText(/valid email address/)).not.toBeInTheDocument();
  });

  it("sends the message and only then shows success", async () => {
    const user = userEvent.setup();
    fetchMock.mockReturnValue(response(200, { ok: true }));
    render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));

    expect(await screen.findByText("Message sent")).toBeInTheDocument();
    expect(screen.getByText(/Thank you, Asha/)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    const payload = JSON.parse(init.body);
    expect(payload).toMatchObject({
      name: "Asha",
      email: "asha@example.com",
      enquiryType: "Other",
      website: "",
    });
    expect(typeof payload.elapsedMs).toBe("number");
  });

  it("blocks duplicate submissions while a request is in flight", async () => {
    const user = userEvent.setup();
    let release!: (value: unknown) => void;
    fetchMock.mockReturnValue(new Promise((resolve) => (release = resolve)));
    render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);

    const submit = screen.getByRole("button", { name: /Send Message/ });
    await user.click(submit);
    expect(screen.getByRole("button", { name: /Sending/ })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: /Sending/ }));
    await user.keyboard("{Enter}");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    release(await response(200, { ok: true }));
    expect(await screen.findByText("Message sent")).toBeInTheDocument();
  });

  it("is honest when the server is not configured and offers an email fallback", async () => {
    const user = userEvent.setup();
    fetchMock.mockReturnValue(response(503, { ok: false, error: "not_configured" }));
    render(<ContactForm enquiryTypes={TYPES} fallbackEmail="me@example.com" />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("not set up");
    expect(screen.queryByText("Message sent")).not.toBeInTheDocument();
    const mailto = screen.getByRole("link", { name: /send it by email/ });
    expect(mailto.getAttribute("href")).toMatch(/^mailto:me@example\.com\?subject=/);
    // The visitor's text is kept so they can retry or email.
    expect(screen.getByLabelText("Name")).toHaveValue("Asha");
  });

  it("shows a failure message on network errors and lets the visitor retry", async () => {
    const user = userEvent.setup();
    fetchMock.mockRejectedValueOnce(new Error("offline")).mockReturnValueOnce(response(200, { ok: true }));
    render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("could not be sent");

    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    await waitFor(() => expect(screen.getByText("Message sent")).toBeInTheDocument());
  });

  it("shows field errors returned by the server", async () => {
    const user = userEvent.setup();
    fetchMock.mockReturnValue(response(400, { ok: false, errors: { email: "Enter a valid email address." } }));
    render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
  });

  it("includes the honeypot value so the server can discard bots", async () => {
    const user = userEvent.setup();
    fetchMock.mockReturnValue(response(200, { ok: true }));
    const { container } = render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);
    const trap = container.querySelector("input[name='website']") as HTMLInputElement;
    expect(trap).toHaveAttribute("tabindex", "-1");
    fireEvent.change(trap, { target: { value: "http://spam" } });
    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).website).toBe("http://spam");
  });

  it("never stores the message in localStorage", async () => {
    const user = userEvent.setup();
    fetchMock.mockReturnValue(response(200, { ok: true }));
    localStorage.clear();
    render(<ContactForm enquiryTypes={TYPES} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    await screen.findByText("Message sent");
    expect(localStorage.length).toBe(0);
  });

  it("preselects the enquiry type from a preset, and applies a repeated request again", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ContactForm enquiryTypes={TYPES} />);
    const select = screen.getByLabelText("Enquiry type") as HTMLSelectElement;
    expect(select.value).toBe("");

    rerender(<ContactForm enquiryTypes={TYPES} preset={{ type: "Other", nonce: 1 }} />);
    expect(select.value).toBe("Other");

    await user.selectOptions(select, "Full-time Opportunity");
    rerender(<ContactForm enquiryTypes={TYPES} preset={{ type: "Other", nonce: 2 }} />);
    expect(select.value).toBe("Other");
  });

  it("ignores a preset that the form does not offer", () => {
    const { rerender } = render(<ContactForm enquiryTypes={TYPES} />);
    rerender(<ContactForm enquiryTypes={TYPES} preset={{ type: "Sales", nonce: 1 }} />);
    expect((screen.getByLabelText("Enquiry type") as HTMLSelectElement).value).toBe("");
  });
});
