import type { Availability, ContactConfig, PersonalInformation, SocialLink } from "../types/portfolio";
import { displayUrl } from "../lib/content";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { ContactForm } from "./ContactForm";
import { ExternalLink } from "./ExternalLink";
import { DownloadIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  id: string;
  number: string;
  person: PersonalInformation;
  contact: ContactConfig;
  availability: Availability;
  socialLinks: SocialLink[];
  resumeUrl?: string;
  /** Enquiry type to preselect in the form. */
  enquiryPreset?: { type: string; nonce: number };
}

export function ContactSection({
  id,
  number,
  person,
  contact,
  availability,
  socialLinks,
  resumeUrl,
  enquiryPreset,
}: ContactSectionProps) {
  type Row = { label: string; node: React.ReactNode };
  const rows: (Row | null)[] = [
    { label: "Name", node: person.fullName },
    person.email
      ? {
          label: "Email",
          node: (
            <a href={`mailto:${person.email}`} className="hover:text-accent">
              {person.email}
            </a>
          ),
        }
      : null,
    person.phone
      ? {
          label: "Phone",
          node: (
            <a href={`tel:${person.phone.replace(/[^+\d]/g, "")}`} className="hover:text-accent">
              {person.phone}
            </a>
          ),
        }
      : null,
    ...socialLinks.map((link) => ({
      label: link.label,
      node: (
        <ExternalLink href={link.url} className="inline-flex items-center gap-2 hover:text-accent" icon={false}>
          {displayUrl(link.url)}
        </ExternalLink>
      ),
    })),
    person.location ? { label: "Location", node: person.location } : null,
  ];
  const visibleRows = rows.filter((row): row is Row => row !== null);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
      <SectionHeading number={number} title={SECTION_TITLES.contact} id={`${id}-title`} lines={contact.heading} />

      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="mb-8 text-base leading-relaxed text-ink-soft">{contact.intro}</p>

          {availability.openTo.length > 0 && (
            <ul className="mb-8 space-y-2" aria-label="Currently open to">
              {availability.openTo.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-soft">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <dl>
            {visibleRows.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 border-b border-rule py-3">
                <dt className="font-mono text-xs text-ink-muted">{row.label}</dt>
                <dd className="break-all text-right font-mono text-xs text-ink">{row.node}</dd>
              </div>
            ))}
          </dl>

          {resumeUrl && (
            <a href={resumeUrl} download className="btn btn-quiet mt-8">
              Download Resume
              <DownloadIcon />
            </a>
          )}
        </Reveal>

        <Reveal className="md:col-span-6 md:col-start-7" delay={100}>
          <ContactForm enquiryTypes={contact.enquiryTypes} fallbackEmail={person.email} preset={enquiryPreset} />
        </Reveal>
      </div>
    </section>
  );
}
