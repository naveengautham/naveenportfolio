import { describe, expect, it } from "vitest";
import { parseRichText, stripRichText } from "./richText";

const targets = { projects: new Set(["navibloom"]), sections: new Set(["services"]) };

describe("rich text links", () => {
  it("turns project and section markers into anchors", () => {
    expect(parseRichText("Built [[NaviBloom|project:navibloom]] and see [[Services|section:services]].", targets)).toEqual([
      { type: "text", text: "Built " },
      { type: "link", text: "NaviBloom", href: "#project-navibloom" },
      { type: "text", text: " and see " },
      { type: "link", text: "Services", href: "#services" },
      { type: "text", text: "." },
    ]);
  });

  it("falls back to plain text when the target is not available", () => {
    expect(parseRichText("Built [[RupeeLeaf|project:rupeeleaf]] today", targets)).toEqual([
      { type: "text", text: "Built RupeeLeaf today" },
    ]);
    expect(parseRichText("[[Nope|section:missing]]", targets)).toEqual([{ type: "text", text: "Nope" }]);
  });

  it("leaves ordinary text, brackets and empty strings alone", () => {
    expect(parseRichText("Plain [text] here", targets)).toEqual([{ type: "text", text: "Plain [text] here" }]);
    expect(parseRichText("", targets)).toEqual([]);
  });

  it("strips markers for plain-text use", () => {
    expect(stripRichText("a [[B|project:x]] c")).toBe("a B c");
  });
});
