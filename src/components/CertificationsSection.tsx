import { useId, useMemo, useState } from "react";
import type { Certification } from "../types/portfolio";
import {
  ALL_CATEGORIES,
  availableFilters,
  canExpand,
  getVisibleCertifications,
  prepareCertifications,
  type CertificationFilter,
} from "../lib/certifications";
import { resolveCertificateAssets } from "../lib/assets";
import { SECTION_TITLES } from "../lib/sections";
import { SectionHeading } from "./SectionHeading";
import { FilterBar } from "./FilterBar";
import { CertificationCard } from "./CertificationCard";
import { CertificatePreviewModal } from "./CertificatePreviewModal";
import { Reveal } from "./Reveal";

interface CertificationsSectionProps {
  id: string;
  number: string;
  heading: string[];
  description: string;
  items: Certification[];
  now: Date;
  /** Public file list, for tests. Defaults to the build-time list. */
  assetFiles?: readonly string[];
}

export function CertificationsSection({
  id,
  number,
  heading,
  description,
  items,
  now,
  assetFiles,
}: CertificationsSectionProps) {
  const [filter, setFilter] = useState<CertificationFilter>(ALL_CATEGORIES);
  const [expanded, setExpanded] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const gridId = useId();

  const certifications = useMemo(() => prepareCertifications(items), [items]);
  const filters = useMemo(() => availableFilters(certifications), [certifications]);
  const visible = getVisibleCertifications(certifications, filter, expanded);
  const showToggle = canExpand(certifications, filter);

  const assetsById = useMemo(
    () => new Map(certifications.map((cert) => [cert.id, resolveCertificateAssets(cert.id, assetFiles)])),
    [certifications, assetFiles],
  );
  const previewCert = previewId ? certifications.find((cert) => cert.id === previewId) : undefined;
  const previewFile = previewCert ? assetsById.get(previewCert.id)?.file : undefined;

  const total = filter === ALL_CATEGORIES ? certifications.length : visible.length;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <SectionHeading
        number={number}
        title={SECTION_TITLES.credentials}
        id={`${id}-title`}
        lines={heading}
        description={description}
      />

      <FilterBar
        label="Filter credentials by category"
        options={filters.map((value) => ({ value }))}
        selected={filter}
        onChange={(value) => {
          setFilter(value);
          setExpanded(false);
        }}
      />

      <p className="mt-5 font-mono text-xs text-ink-muted" role="status" aria-live="polite">
        Showing {visible.length} of {total} credentials
      </p>

      <ul id={gridId} className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert) => (
          <li key={cert.id}>
            <Reveal className="h-full">
              <CertificationCard
                cert={cert}
                assets={assetsById.get(cert.id) ?? {}}
                now={now}
                onPreview={setPreviewId}
              />
            </Reveal>
          </li>
        ))}
      </ul>

      {showToggle && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="btn btn-primary"
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show Featured Only" : `View All Credentials (${certifications.length})`}
          </button>
        </div>
      )}

      {previewCert && previewFile && (
        <CertificatePreviewModal
          title={previewCert.title}
          issuer={previewCert.issuer}
          file={previewFile}
          verifyUrl={previewCert.verifyUrl}
          onClose={() => setPreviewId(null)}
        />
      )}
    </section>
  );
}
