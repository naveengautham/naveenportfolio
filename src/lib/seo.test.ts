import { describe, expect, it } from "vitest";
import { portfolioData } from "../data/portfolioData";
import { buildPersonJsonLd, buildRobotsTxt, buildSeoHead, buildSitemapXml } from "./seo";

const NOW = new Date(2026, 11, 21);

describe("SEO head", () => {
  const head = buildSeoHead(portfolioData, { now: NOW });

  it("includes title, description, canonical and Open Graph tags from the data", () => {
    expect(head).toContain("<title>Naveen Udayakumar | Senior Software Development Engineer | React &amp; AI Applications</title>");
    expect(head).toContain("with 7+ years of React and JavaScript experience");
    expect(head).toContain('<link rel="canonical" href="https://naveenportfolio-sandy.vercel.app/" />');
    expect(head).toContain('property="og:title"');
    expect(head).toContain('property="og:url"');
    expect(head).toContain('name="twitter:card" content="summary"');
  });

  it("calculates the years in the description from the date", () => {
    expect(buildSeoHead(portfolioData, { now: new Date(2027, 2, 1) })).toContain("with 8+ years");
  });

  it("adds an image tag only when a social image exists", () => {
    expect(head).not.toContain("og:image");
    const withImage = buildSeoHead(portfolioData, { now: NOW, ogImagePath: "/og-image.png" });
    expect(withImage).toContain('property="og:image" content="https://naveenportfolio-sandy.vercel.app/og-image.png"');
    expect(withImage).toContain("summary_large_image");
  });

  it("emits Person structured data without email or phone", () => {
    const ld = buildPersonJsonLd(portfolioData, NOW);
    expect(ld["@type"]).toBe("Person");
    expect(ld.sameAs).toEqual(portfolioData.socialLinks.map((l) => l.url));
    expect(ld.address.addressCountry).toBe("IN");
    const json = JSON.stringify(ld);
    expect(json).not.toContain(portfolioData.personalInformation.email!);
    expect(json).not.toContain("7338982355");
  });

  it("escapes markup in values", () => {
    const hostile = {
      ...portfolioData,
      seoMetadata: { ...portfolioData.seoMetadata, title: 'A "quoted" <b>title</b>' },
    };
    const out = buildSeoHead(hostile, { now: NOW });
    expect(out).toContain("A &quot;quoted&quot; &lt;b&gt;title&lt;/b&gt;");
    expect(out).not.toContain("<b>title");
  });

  it("builds robots.txt and sitemap.xml from the site URL", () => {
    expect(buildRobotsTxt("https://x.example")).toContain("Sitemap: https://x.example/sitemap.xml");
    expect(buildSitemapXml("https://x.example")).toContain("<loc>https://x.example/</loc>");
  });
});
