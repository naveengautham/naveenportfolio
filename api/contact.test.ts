// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "./contact";

type Captured = { status: number; body: unknown; headers: Record<string, string> };

function run(req: { method?: string; body?: unknown; headers?: Record<string, string> }): Promise<Captured> {
  return new Promise((resolve) => {
    const out: Captured = { status: 0, body: undefined, headers: {} };
    const res = {
      setHeader: (k: string, v: string) => void (out.headers[k] = v),
      status(code: number) {
        out.status = code;
        return res;
      },
      json(body: unknown) {
        out.body = body;
        resolve(out);
      },
    };
    void handler({ method: "POST", headers: {}, ...req }, res);
  });
}

const goodBody = {
  name: "Asha",
  email: "asha@example.com",
  enquiryType: "Freelance Website Development",
  message: "I would like a website for my business.",
  website: "",
  elapsedMs: 15000,
};

describe("POST /api/contact", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("CONTACT_TO_EMAIL", "me@example.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "site@example.com");
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("rejects other methods", async () => {
    const out = await run({ method: "GET" });
    expect(out.status).toBe(405);
    expect(out.headers.Allow).toBe("POST");
  });

  it("rejects requests from another origin", async () => {
    const out = await run({ body: goodBody, headers: { origin: "https://evil.example", host: "site.example" } });
    expect(out.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("quietly ignores bots: filled honeypot or instant submit, and sends nothing", async () => {
    expect((await run({ body: { ...goodBody, website: "http://spam" } })).status).toBe(200);
    expect((await run({ body: { ...goodBody, elapsedMs: 300 } })).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("validates input on the server", async () => {
    const out = await run({ body: { ...goodBody, email: "nope", message: "short", enquiryType: "Sales" } });
    expect(out.status).toBe(400);
    expect(Object.keys((out.body as { errors: object }).errors).sort()).toEqual(["email", "enquiryType", "message"]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports not_configured instead of pretending to send", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const out = await run({ body: goodBody });
    expect(out.status).toBe(503);
    expect(out.body).toEqual({ ok: false, error: "not_configured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends through the provider with the key in a header only", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    const out = await run({ body: goodBody });
    expect(out).toMatchObject({ status: 200, body: { ok: true } });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer test-key");
    const payload = JSON.parse(init.body);
    expect(payload).toMatchObject({ from: "site@example.com", to: ["me@example.com"], reply_to: "asha@example.com" });
    expect(init.body).not.toContain("test-key");
  });

  it("strips line breaks so user input cannot add email headers", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    await run({ body: { ...goodBody, name: "Asha\r\nBcc: victim@example.com" } });
    const payload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(payload.subject).not.toMatch(/[\r\n]/);
  });

  it("returns an error when the provider rejects the message", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 422 });
    expect((await run({ body: goodBody })).status).toBe(502);
    fetchMock.mockRejectedValue(new Error("network"));
    expect((await run({ body: goodBody })).status).toBe(502);
  });

  it("never logs the key or the visitor's message", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    await run({ body: goodBody });
    const logged = JSON.stringify((console.error as ReturnType<typeof vi.fn>).mock.calls);
    expect(logged).not.toContain("test-key");
    expect(logged).not.toContain("website for my business");
  });
});
