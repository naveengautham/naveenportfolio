import type { ReactNode } from "react";
import { ExternalIcon } from "./Icons";

interface ExternalLinkProps {
  /** The link is not rendered when this is empty, so no dead buttons appear. */
  href?: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

/** Opens in a new tab with safe `rel` values and tells screen readers about it. */
export function ExternalLink({ href, children, className = "", icon = true }: ExternalLinkProps) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {icon && <ExternalIcon />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
