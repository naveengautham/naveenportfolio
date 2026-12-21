/**
 * Contact form endpoint (Vercel Serverless Function, served at POST /api/contact).
 *
 * Environment variables (set in Vercel > Project > Settings > Environment Variables,
 * or in a local .env file that is never committed). See .env.example.
 *   RESEND_API_KEY       API key from https://resend.com
 *   CONTACT_TO_EMAIL     where messages are delivered
 *   CONTACT_FROM_EMAIL   a sender address allowed by your Resend account
 *
 * If any of them is missing the endpoint answers 503 { error: "not_configured" } and the
 * site shows an honest error with a mailto fallback. It never pretends to deliver.
 *
 * This file is self-contained on purpose: Vercel compiles /api separately, and
 * relative imports from /src can fail in ES module projects. The validation rules mirror
 * src/lib/contactValidation.ts.
 */

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
  setHeader(name: string, value: string): void;
}

const ENQUIRY_TYPES = [
  "Full-time Opportunity",
  "Freelance Website Development",
  "React Application Development",
  "AI Application Development",
  "Business Dashboard",
  "Technical Collaboration",
  "Other",
];

const LIMITS = { name: 100, email: 254, message: 4000, minMessage: 10 };
const MIN_FILL_TIME_MS = 2000; // a human cannot fill the form faster than this
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = Partial<Record<"name" | "email" | "enquiryType" | "message", string>>;

const header = (req: ApiRequest, name: string): string | undefined => {
  const value = req.headers[name];
  return Array.isArray(value) ? value[0] : value;
};

/** Removes line breaks so user input can never inject extra email headers. */
const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

function validate(input: Record<string, unknown>): { errors: Errors; clean: Record<string, string> } {
  const text = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const clean = {
    name: singleLine(text("name")),
    email: singleLine(text("email")),
    enquiryType: text("enquiryType"),
    message: text("message"),
  };
  const errors: Errors = {};

  if (!clean.name) errors.name = "Enter your name.";
  else if (clean.name.length > LIMITS.name) errors.name = "Name is too long.";

  if (!clean.email) errors.email = "Enter your email address.";
  else if (clean.email.length > LIMITS.email || !EMAIL_PATTERN.test(clean.email))
    errors.email = "Enter a valid email address.";

  if (!ENQUIRY_TYPES.includes(clean.enquiryType)) errors.enquiryType = "Choose one of the listed enquiry types.";

  if (clean.message.length < LIMITS.minMessage) errors.message = `Message must be at least ${LIMITS.minMessage} characters.`;
  else if (clean.message.length > LIMITS.message) errors.message = "Message is too long.";

  return { errors, clean };
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  // Same-origin only: reject browsers posting from another site.
  const origin = header(req, "origin");
  const host = header(req, "host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* invalid origin header */
    }
    if (originHost !== host) {
      res.status(403).json({ ok: false, error: "forbidden" });
      return;
    }
  }

  const input = (typeof req.body === "object" && req.body !== null ? req.body : {}) as Record<string, unknown>;

  // Spam traps: a filled hidden field, or a form submitted implausibly fast. Bots get a
  // quiet 200 so they do not learn the rule. Nothing is sent.
  const elapsed = typeof input.elapsedMs === "number" ? input.elapsedMs : Number.POSITIVE_INFINITY;
  if ((typeof input.website === "string" && input.website.length > 0) || elapsed < MIN_FILL_TIME_MS) {
    res.status(200).json({ ok: true });
    return;
  }

  const { errors, clean } = validate(input);
  if (Object.keys(errors).length > 0) {
    res.status(400).json({ ok: false, error: "validation_failed", errors });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    res.status(503).json({ ok: false, error: "not_configured" });
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: clean.email,
        subject: `Portfolio enquiry: ${clean.enquiryType} (${clean.name})`,
        text: `Name: ${clean.name}\nEmail: ${clean.email}\nEnquiry type: ${clean.enquiryType}\n\n${clean.message}\n`,
      }),
    });

    if (!response.ok) {
      // Log the status only. Never log the key, the message body or the visitor's details.
      console.error(`contact: email provider responded with HTTP ${response.status}`);
      res.status(502).json({ ok: false, error: "send_failed" });
      return;
    }
    res.status(200).json({ ok: true });
  } catch {
    console.error("contact: could not reach the email provider");
    res.status(502).json({ ok: false, error: "send_failed" });
  }
}
