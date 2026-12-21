import { describe, expect, it } from "vitest";
import { buildMailtoLink, isValidEmail, validateContact, type ContactValues } from "./contactValidation";

const TYPES = ["Full-time Opportunity", "Other"];
const valid: ContactValues = {
  name: "Asha",
  email: "asha@example.com",
  enquiryType: "Other",
  message: "Hello, I would like to talk about a project.",
};

describe("contact validation", () => {
  it("accepts a complete, valid form", () => {
    expect(validateContact(valid, TYPES)).toEqual({});
  });

  it("requires every field", () => {
    const errors = validateContact({ name: " ", email: "", enquiryType: "", message: "" }, TYPES);
    expect(Object.keys(errors).sort()).toEqual(["email", "enquiryType", "message", "name"]);
  });

  it("validates the email format", () => {
    for (const bad of ["plain", "a@b", "a b@c.com", "@c.com", "a@@c.com"]) {
      expect(isValidEmail(bad)).toBe(false);
    }
    expect(isValidEmail("name.surname+tag@sub.example.co.in")).toBe(true);
    expect(validateContact({ ...valid, email: "nope" }, TYPES).email).toMatch(/valid email/);
  });

  it("enforces message and name length", () => {
    expect(validateContact({ ...valid, message: "short" }, TYPES).message).toMatch(/at least/);
    expect(validateContact({ ...valid, message: "x".repeat(4001) }, TYPES).message).toMatch(/or fewer/);
    expect(validateContact({ ...valid, name: "n".repeat(101) }, TYPES).name).toMatch(/or fewer/);
  });

  it("rejects an enquiry type that is not listed", () => {
    expect(validateContact({ ...valid, enquiryType: "Sales" }, TYPES).enquiryType).toBeDefined();
  });

  it("builds an encoded mailto fallback", () => {
    const link = buildMailtoLink("me@example.com", valid);
    expect(link.startsWith("mailto:me@example.com?subject=")).toBe(true);
    expect(link).toContain(encodeURIComponent("Portfolio enquiry: Other"));
    expect(link).not.toContain(" ");
  });
});
