import type { SocialLink } from "../types/portfolio";
import { ExternalLink } from "./ExternalLink";

interface FooterProps {
  fullName: string;
  location?: string;
  socialLinks: SocialLink[];
  year: number;
}

export function Footer({ fullName, location, socialLinks, year }: FooterProps) {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 border-t border-rule px-6 py-10 md:flex-row md:items-center md:px-10">
      <p className="font-mono text-xs text-ink-muted">
        © {year} {fullName}
        {location ? ` · ${location}` : ""}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {socialLinks.map((link) => (
          <li key={link.url}>
            <ExternalLink href={link.url} className="text-link">
              {link.label}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </footer>
  );
}
