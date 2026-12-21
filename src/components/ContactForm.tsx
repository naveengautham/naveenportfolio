import { useEffect, useId, useRef, useState } from "react";
import {
  buildMailtoLink,
  LIMITS,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "../lib/contactValidation";
import { ArrowRightIcon } from "./Icons";

interface ContactFormProps {
  enquiryTypes: string[];
  /** Used for the fallback mailto link when the server cannot send the message. */
  fallbackEmail?: string;
  /** Server endpoint. Defaults to the Vercel function in /api/contact.ts. */
  endpoint?: string;
  /**
   * Preselects an enquiry type. A new `nonce` applies it again (for example when the
   * same button is pressed twice). Ignored if the type is not one of `enquiryTypes`.
   */
  preset?: { type: string; nonce: number };
}

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; name: string }
  | { kind: "error"; reason: "not-configured" | "failed" };

const EMPTY: ContactValues = { name: "", email: "", enquiryType: "", message: "" };
const FIELD_ORDER: (keyof ContactValues)[] = ["name", "email", "enquiryType", "message"];

/**
 * Contact form with client-side validation, accessible errors and a real server call.
 * Success is only shown after the server confirms the message was sent. If the server
 * is unavailable or not configured, the visitor gets an honest error and a mailto link.
 */
export function ContactForm({ enquiryTypes, fallbackEmail, endpoint = "/api/contact", preset }: ContactFormProps) {
  const uid = useId();
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(Date.now());
  const submitting = useRef(false); // blocks double submits before React re-renders

  // Apply a preselected enquiry type (from the "Discuss a Project" button).
  useEffect(() => {
    if (!preset || !enquiryTypes.includes(preset.type)) return;
    setValues((current) => ({ ...current, enquiryType: preset.type }));
    setErrors((current) => ({ ...current, enquiryType: undefined }));
    // Only the nonce signals a new request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset?.nonce]);

  const fieldId = (name: keyof ContactValues | "website") => `${uid}-${name}`;
  const errorId = (name: keyof ContactValues) => `${uid}-${name}-error`;

  const update = (name: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const found = validateContact(values, enquiryTypes);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    submitting.current = true;
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          enquiryType: values.enquiryType,
          message: values.message.trim(),
          website: honeypot,
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: ContactErrors;
      };

      if (response.ok && body.ok) {
        setStatus({ kind: "success", name: values.name.trim() });
        setValues(EMPTY);
      } else if (response.status === 400 && body.errors) {
        setErrors(body.errors);
        setStatus({ kind: "idle" });
      } else {
        setStatus({ kind: "error", reason: body.error === "not_configured" ? "not-configured" : "failed" });
      }
    } catch {
      setStatus({ kind: "error", reason: "failed" });
    } finally {
      submitting.current = false;
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="border-l border-rule py-8 pl-8">
        <p className="mb-4 font-mono text-xs text-accent">Message sent</p>
        <p className="font-display text-3xl font-light">
          Thank you, {status.name}.
          <br />
          <em className="text-ink-soft">I&apos;ll be in touch.</em>
        </p>
        <button type="button" className="text-link mt-8" onClick={() => setStatus({ kind: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = status.kind === "sending";
  const describedBy = (name: keyof ContactValues) => (errors[name] ? errorId(name) : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={sending} className="flex flex-col gap-7">
      <div>
        <label htmlFor={fieldId("name")} className="field-label">
          Name
        </label>
        <input
          id={fieldId("name")}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={LIMITS.name}
          required
          className="field"
          placeholder="Your name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
        />
        {errors.name && (
          <p id={errorId("name")} className="mt-2 text-sm text-[#e8a597]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={fieldId("email")} className="field-label">
          Email
        </label>
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          required
          className="field"
          placeholder="you@example.com"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email")}
        />
        {errors.email && (
          <p id={errorId("email")} className="mt-2 text-sm text-[#e8a597]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={fieldId("enquiryType")} className="field-label">
          Enquiry type
        </label>
        <select
          id={fieldId("enquiryType")}
          name="enquiryType"
          required
          className="field bg-ground"
          value={values.enquiryType}
          onChange={(e) => update("enquiryType", e.target.value)}
          aria-invalid={errors.enquiryType ? true : undefined}
          aria-describedby={describedBy("enquiryType")}
        >
          <option value="">Choose an option</option>
          {enquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.enquiryType && (
          <p id={errorId("enquiryType")} className="mt-2 text-sm text-[#e8a597]">
            {errors.enquiryType}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={fieldId("message")} className="field-label">
          Message
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          rows={5}
          maxLength={LIMITS.message}
          className="field min-h-32 resize-y"
          placeholder="Tell me about your project or role"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message")}
        />
        {errors.message && (
          <p id={errorId("message")} className="mt-2 text-sm text-[#e8a597]">
            {errors.message}
          </p>
        )}
      </div>

      {/* Spam trap. Real visitors never see or reach this field. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={fieldId("website")}>Leave this field empty</label>
        <input
          id={fieldId("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col items-start gap-5">
        <button type="submit" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60" disabled={sending}>
          {sending ? "Sending…" : "Send Message"}
          {!sending && <ArrowRightIcon />}
        </button>

        <p className="sr-only" role="status">
          {sending ? "Sending your message" : ""}
        </p>

        {status.kind === "error" && (
          <div role="alert" className="border border-[#e8a597]/50 p-4 text-sm leading-relaxed text-ink-soft">
            <p>
              {status.reason === "not-configured"
                ? "The contact form is not set up on this site yet, so your message was not sent."
                : "Your message could not be sent."}
            </p>
            {fallbackEmail && (
              <p className="mt-2">
                You can{" "}
                <a href={buildMailtoLink(fallbackEmail, values)} className="text-accent underline underline-offset-4">
                  send it by email instead
                </a>
                , or write to {fallbackEmail}.
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
