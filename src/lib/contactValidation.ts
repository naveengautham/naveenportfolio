/**
 * Contact form validation, used in the browser. The server endpoint
 * (api/contact.ts) repeats these checks because browser validation can be bypassed.
 */

export const LIMITS = {
  name: 100,
  email: 254,
  message: 4000,
  minMessage: 10,
} as const;

export interface ContactValues {
  name: string;
  email: string;
  enquiryType: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

// Deliberately simple: one "@", no spaces, a dot in the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length <= LIMITS.email && EMAIL_PATTERN.test(value);
}

export function validateContact(values: ContactValues, enquiryTypes: string[]): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Name must be ${LIMITS.name} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address, for example name@example.com.";

  if (!values.enquiryType) errors.enquiryType = "Choose the type of enquiry.";
  else if (!enquiryTypes.includes(values.enquiryType)) errors.enquiryType = "Choose one of the listed enquiry types.";

  if (!message) errors.message = "Enter a message.";
  else if (message.length < LIMITS.minMessage)
    errors.message = `Message must be at least ${LIMITS.minMessage} characters.`;
  else if (message.length > LIMITS.message)
    errors.message = `Message must be ${LIMITS.message} characters or fewer.`;

  return errors;
}

/** Fallback when the server endpoint is unavailable: a prefilled email. */
export function buildMailtoLink(email: string, values: ContactValues): string {
  const subject = `Portfolio enquiry: ${values.enquiryType || "General"}`;
  const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
