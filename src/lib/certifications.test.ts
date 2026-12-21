import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import {
  availableFilters,
  canExpand,
  filterCertifications,
  getExpiryStatus,
  getVisibleCertifications,
  prepareCertifications,
} from "./certifications";
import type { Certification } from "../types/portfolio";

const NOW = new Date(2026, 11, 21);
const certs = prepareCertifications(portfolioData.certifications.items);
const byId = (id: string) => certs.find((c) => c.id === id) as Certification;

describe("certification expiry", () => {
  it("reports valid, expired, or nothing when there is no expiry", () => {
    expect(getExpiryStatus(byId("google-adk"), NOW)).toBe("valid"); // expires Oct 2031
    expect(getExpiryStatus(byId("github-copilot"), NOW)).toBe("valid"); // Sep 2027
    expect(getExpiryStatus(byId("ai-generalist"), NOW)).toBeUndefined();
  });

  it("flips to expired once the expiry month has passed", () => {
    expect(getExpiryStatus(byId("github-copilot"), new Date(2027, 8, 30))).toBe("valid");
    expect(getExpiryStatus(byId("github-copilot"), new Date(2027, 9, 1))).toBe("expired");
  });
});

describe("certification ordering and visibility", () => {
  it("has 16 unique published records", () => {
    expect(certs).toHaveLength(16);
    expect(new Set(certs.map((c) => c.id)).size).toBe(16);
  });

  it("puts featured credentials first, newest first, undated last", () => {
    const ids = certs.map((c) => c.id);
    expect(ids.slice(0, 6)).toEqual([
      "google-antigravity",
      "google-adk",
      "ai-generalist",
      "github-copilot",
      "google-generative-ai-leader",
      "ibm-generative-ai",
    ]);
    expect(ids.slice(-2)).toEqual(["be10x-ai-tools-workshop", "thriving-together"]);
  });

  it("shows six featured credentials until expanded", () => {
    expect(getVisibleCertifications(certs, "All", false)).toHaveLength(6);
    expect(getVisibleCertifications(certs, "All", true)).toHaveLength(16);
    expect(canExpand(certs, "All")).toBe(true);
  });

  it("shows every credential in a category and never collapses it", () => {
    const agentic = getVisibleCertifications(certs, "Agentic AI", false);
    expect(agentic.map((c) => c.id).sort()).toEqual(["gen-ai-agents", "google-adk"]);
    expect(canExpand(certs, "Agentic AI")).toBe(false);
    expect(filterCertifications(certs, "Professional Development")).toHaveLength(2);
  });

  it("falls back to everything when nothing is featured", () => {
    const none = certs.map((c) => ({ ...c, featured: false }));
    expect(getVisibleCertifications(none, "All", false)).toHaveLength(16);
    expect(canExpand(none, "All")).toBe(false);
  });

  it("offers only filters that have credentials", () => {
    expect(availableFilters(certs)).toEqual([
      "All",
      "Generative AI",
      "Agentic AI",
      "AI Development Tools",
      "Front-End Development",
      "Professional Development",
    ]);
    expect(availableFilters(certs.filter((c) => c.category === "Generative AI"))).toEqual([
      "All",
      "Generative AI",
    ]);
  });
});
