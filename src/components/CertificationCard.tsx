import type { Certification } from "../types/portfolio";
import type { CertificateAssets } from "../lib/assets";
import { CREDENTIAL_TYPE_LABELS, getExpiryStatus } from "../lib/certifications";
import { formatYearMonth } from "../lib/dates";
import { ExternalLink } from "./ExternalLink";
import { DownloadIcon } from "./Icons";

interface CertificationCardProps {
  cert: Certification;
  assets: CertificateAssets;
  now: Date;
  onPreview: (id: string) => void;
}

export function CertificationCard({ cert, assets, now, onPreview }: CertificationCardProps) {
  const expiry = getExpiryStatus(cert, now);
  const hasActions = Boolean(assets.file || cert.verifyUrl || cert.programmeUrl);

  return (
    <article className="flex h-full flex-col border border-rule transition-colors duration-300 hover:bg-ground-raised focus-within:bg-ground-raised">
      {assets.thumbnail ? (
        <div className="overflow-hidden border-b border-rule bg-ground-raised" style={{ aspectRatio: "16 / 10" }}>
          <img
            src={assets.thumbnail}
            alt={`Preview of the ${cert.title} certificate`}
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </div>
      ) : (
        // No certificate image yet: show the issuer as typography instead of a placeholder picture.
        <div className="flex items-end border-b border-rule bg-ground-raised px-6 pb-4 pt-10" aria-hidden="true">
          <span className="font-display text-2xl font-light italic text-accent">{cert.issuer}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
          <p className="text-accent">{CREDENTIAL_TYPE_LABELS[cert.type]}</p>
          {cert.featured && <p className="text-ink-muted">Featured</p>}
        </div>

        <h3 className="font-display text-xl font-light leading-snug">{cert.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{cert.issuer}</p>

        <dl className="mt-4 space-y-1.5 font-mono text-xs">
          {cert.issued && (
            <div className="flex gap-2">
              <dt className="text-ink-muted">Issued</dt>
              <dd className="text-ink-soft">
                <time dateTime={cert.issued}>{formatYearMonth(cert.issued)}</time>
              </dd>
            </div>
          )}
          {cert.expires && expiry && (
            <div className="flex gap-2">
              <dt className="text-ink-muted">{expiry === "expired" ? "Expired" : "Valid until"}</dt>
              <dd className={expiry === "expired" ? "text-ink-soft line-through decoration-ink-muted" : "text-ink-soft"}>
                <time dateTime={cert.expires}>{formatYearMonth(cert.expires)}</time>
                {expiry === "expired" && <span className="sr-only"> (expired)</span>}
              </dd>
            </div>
          )}
          {cert.credentialId && (
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-muted">ID</dt>
              <dd className="break-all text-ink-soft">{cert.credentialId}</dd>
            </div>
          )}
        </dl>

        <p className="mt-4">
          <span className="tag">{cert.category}</span>
        </p>

        {hasActions && (
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-6">
            {assets.file && (
              <button type="button" className="text-link text-accent" onClick={() => onPreview(cert.id)}>
                View certificate
                <span className="sr-only">: {cert.title}</span>
              </button>
            )}
            <ExternalLink href={cert.verifyUrl} className="text-link">
              Verify credential
              <span className="sr-only">: {cert.title}</span>
            </ExternalLink>
            <ExternalLink href={cert.programmeUrl} className="text-link">
              View programme
              <span className="sr-only">: {cert.title}</span>
            </ExternalLink>
            {assets.file && (
              <a href={assets.file.url} download className="text-link">
                Download
                <DownloadIcon />
                <span className="sr-only">: {cert.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
