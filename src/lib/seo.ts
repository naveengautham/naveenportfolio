import type { PortfolioData } from "../types/portfolio.ts";
import { getTokens, interpolate } from "./content.ts";

/**
 * Builds the SEO <head> tags from portfolioData. Used by vite.config.ts at build
 * time (and by the dev server), so the title, description, Open Graph tags and
 * structured data always match the content file. Pure functions, no DOM access.
 */

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Safe inside a <script> tag. */
const jsonForScript = (value: unknown) => JSON.stringify(value, null, 2).replace(/</g, "\\u003c");

export interface SeoOptions {
  /** Path of an existing social image inside public/, for example "/og-image.png". */
  ogImagePath?: string;
  /** Date used for the calculated years. Defaults to now (build time). */
  now?: Date;
}

export function buildPersonJsonLd(data: PortfolioData, now: Date = new Date()) {
  const person = data.personalInformation;
  const education = data.education[0];
  const [city, region, country] = person.location.split(",").map((part) => part.trim());
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.fullName,
    jobTitle: person.designation,
    url: data.seoMetadata.siteUrl,
    description: interpolate(data.seoMetadata.description, getTokens(data, now)),
    worksFor: { "@type": "Organization", name: person.organisation },
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressRegion: region,
      addressCountry: country === "India" ? "IN" : country,
    },
    ...(education
      ? { alumniOf: { "@type": "CollegeOrUniversity", name: education.institution } }
      : {}),
    sameAs: data.socialLinks.map((link) => link.url),
  };
}

export function buildSeoHead(data: PortfolioData, options: SeoOptions = {}): string {
  const { siteUrl, locale } = data.seoMetadata;
  const tokens = getTokens(data, options.now ?? new Date());
  // The years in the description are calculated when the site is built.
  const title = interpolate(data.seoMetadata.title, tokens);
  const description = interpolate(data.seoMetadata.description, tokens);
  const name = data.personalInformation.fullName;
  const image = options.ogImagePath ? `${siteUrl}${options.ogImagePath}` : undefined;

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="author" content="${escapeHtml(name)}" />`,
    `<meta name="theme-color" content="#0d0c0a" />`,
    `<link rel="canonical" href="${escapeHtml(siteUrl)}/" />`,
    `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(name)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(siteUrl)}/" />`,
    `<meta property="og:locale" content="${escapeHtml(locale)}" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  ];
  if (image) {
    tags.push(`<meta property="og:image" content="${escapeHtml(image)}" />`);
    tags.push(`<meta property="og:image:alt" content="${escapeHtml(name)}" />`);
    tags.push(`<meta name="twitter:image" content="${escapeHtml(image)}" />`);
  }
  tags.push(`<script type="application/ld+json">\n${jsonForScript(buildPersonJsonLd(data, options.now))}\n</script>`);
  return tags.join("\n    ");
}

export function buildRobotsTxt(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

export function buildSitemapXml(siteUrl: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${escapeHtml(siteUrl)}/</loc>\n  </url>\n</urlset>\n`;
}
