import { useEffect, useId, useRef, useState } from "react";
import type { CertificateFileKind } from "../lib/assets";
import { CloseIcon, DownloadIcon, MinusIcon, PlusIcon } from "./Icons";
import { ExternalLink } from "./ExternalLink";

interface CertificatePreviewModalProps {
  title: string;
  issuer: string;
  file: { url: string; kind: CertificateFileKind };
  verifyUrl?: string;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ZOOM_MIN = 1;
const ZOOM_MAX = 3;
const ZOOM_STEP = 0.25;

/**
 * Accessible certificate preview.
 * - role="dialog" with aria-modal and a labelled title
 * - focus moves into the dialog, is trapped there, and returns to the opener on close
 * - Escape, the Close button and a click on the backdrop close it
 * - page scrolling is locked while it is open
 * Images get zoom controls. PDFs use the browser's own PDF viewer, with an
 * "Open in new tab" fallback for browsers that cannot show PDFs inline.
 */
export function CertificatePreviewModal({ title, issuer, file, verifyUrl, onClose }: CertificatePreviewModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(1);

  // Move focus in, lock scrolling, and undo both on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, []);

  // Escape closes the dialog wherever focus currently is.
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [onClose]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && (current === first || !dialogRef.current?.contains(current))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (current === last || !dialogRef.current?.contains(current))) {
      event.preventDefault();
      first.focus();
    }
  };

  const zoomBy = (delta: number) =>
    setZoom((value) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round((value + delta) * 100) / 100)));

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ground/90 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        className="flex max-h-[100dvh] w-full max-w-4xl flex-col border border-rule bg-ground-raised sm:max-h-[92dvh]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule p-5">
          <div>
            <h2 id={titleId} className="font-display text-xl font-light md:text-2xl">
              {title}
            </h2>
            <p className="mt-1 font-mono text-xs text-ink-muted">{issuer}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="btn btn-quiet btn-small shrink-0"
            aria-label="Close certificate preview"
          >
            <CloseIcon />
            Close
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-ground p-3 md:p-5">
          {file.kind === "image" ? (
            <img
              src={file.url}
              alt={`Certificate: ${title}, issued by ${issuer}`}
              decoding="async"
              className="mx-auto h-auto max-w-none"
              style={{ width: `${zoom * 100}%` }}
            />
          ) : (
            <object data={`${file.url}#view=FitH`} type="application/pdf" className="h-[60dvh] w-full" aria-label={`Certificate PDF: ${title}`}>
              <p className="p-6 text-sm text-ink-soft">
                This browser cannot show the PDF here. Use “Open in new tab” or “Download” below.
              </p>
            </object>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-rule p-4">
          {file.kind === "image" && (
            <div className="mr-auto flex items-center gap-2" role="group" aria-label="Zoom">
              <button
                type="button"
                className="btn btn-quiet btn-small"
                onClick={() => zoomBy(-ZOOM_STEP)}
                disabled={zoom <= ZOOM_MIN}
                aria-label="Zoom out"
              >
                <MinusIcon />
              </button>
              <button
                type="button"
                className="btn btn-quiet btn-small"
                onClick={() => zoomBy(ZOOM_STEP)}
                disabled={zoom >= ZOOM_MAX}
                aria-label="Zoom in"
              >
                <PlusIcon />
              </button>
              <button type="button" className="btn btn-quiet btn-small" onClick={() => setZoom(1)} disabled={zoom === 1}>
                Reset
              </button>
              <span className="font-mono text-xs text-ink-muted" role="status">
                {Math.round(zoom * 100)}%
              </span>
            </div>
          )}
          <a href={file.url} download className="btn btn-quiet btn-small">
            <DownloadIcon />
            Download
          </a>
          <ExternalLink href={file.url} className="btn btn-quiet btn-small">
            Open in new tab
          </ExternalLink>
          <ExternalLink href={verifyUrl} className="btn btn-primary btn-small">
            Verify credential
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}
