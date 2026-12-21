import { describe, expect, it } from "vitest";
import {
  findPublicAsset,
  findPublicFile,
  resolveCertificateAssets,
  resolveProjectScreenshot,
  resolveResume,
} from "./assets";

const files = [
  "certificates/google-adk.pdf",
  "certificates/github-copilot.PNG",
  "certificates/github-copilot-thumb.webp",
  "certificates/ai-generalist.jpg",
  "projects/navibloom.webp",
  "resume/Naveen-Udayakumar-Resume.pdf",
];

describe("asset discovery", () => {
  it("finds files case-insensitively and returns a root path", () => {
    expect(findPublicAsset("certificates", "github-copilot", ["png"], files)).toBe(
      "/certificates/github-copilot.PNG",
    );
    expect(findPublicFile("/resume/naveen-udayakumar-resume.pdf", files)).toBe(
      "/resume/Naveen-Udayakumar-Resume.pdf",
    );
  });

  it("returns undefined when the file is missing", () => {
    expect(findPublicAsset("certificates", "missing", ["pdf"], files)).toBeUndefined();
    expect(resolveResume("nope.pdf", files)).toBeUndefined();
    expect(resolveResume("nope.pdf", [])).toBeUndefined();
  });

  it("classifies certificate files and picks thumbnails", () => {
    expect(resolveCertificateAssets("google-adk", files)).toEqual({
      file: { url: "/certificates/google-adk.pdf", kind: "pdf" },
      thumbnail: undefined, // PDFs are never loaded just to make a thumbnail
    });
    const copilot = resolveCertificateAssets("github-copilot", files);
    expect(copilot.file?.kind).toBe("image");
    expect(copilot.thumbnail).toBe("/certificates/github-copilot-thumb.webp");
    // An image certificate doubles as its own thumbnail when no thumb file exists.
    expect(resolveCertificateAssets("ai-generalist", files).thumbnail).toBe("/certificates/ai-generalist.jpg");
    expect(resolveCertificateAssets("unknown", files)).toEqual({ file: undefined, thumbnail: undefined });
  });

  it("finds project screenshots", () => {
    expect(resolveProjectScreenshot("navibloom", files)).toBe("/projects/navibloom.webp");
    expect(resolveProjectScreenshot("rupeeleaf", files)).toBeUndefined();
  });
});
