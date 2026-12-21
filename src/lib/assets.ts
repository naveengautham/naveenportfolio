/**
 * Asset discovery.
 *
 * `vite.config.ts` lists every file in `public/` at build time and exposes it as
 * `__PUBLIC_ASSETS__` (paths relative to `public/`, for example
 * "certificates/google-adk.pdf"). That lets the UI hide buttons, thumbnails and
 * images whose file does not exist yet, so nothing renders broken.
 *
 * Adding a new file to `public/` therefore needs no code change. During
 * `npm run dev`, restart the dev server so the new file is picked up.
 */

declare const __PUBLIC_ASSETS__: string[] | undefined;

const PUBLIC_FILES: string[] =
  typeof __PUBLIC_ASSETS__ !== "undefined" && Array.isArray(__PUBLIC_ASSETS__)
    ? __PUBLIC_ASSETS__
    : [];

export const CERTIFICATE_EXTENSIONS = ["pdf", "png", "jpg", "jpeg", "webp"] as const;
export const IMAGE_EXTENSIONS = ["webp", "png", "jpg", "jpeg", "avif"] as const;

/** Returns "/dir/name.ext" for the first matching extension that exists in `public/`. */
export function findPublicAsset(
  dir: string,
  baseName: string,
  extensions: readonly string[],
  files: readonly string[] = PUBLIC_FILES,
): string | undefined {
  const lookup = new Map(files.map((file) => [file.toLowerCase(), file]));
  for (const ext of extensions) {
    const found = lookup.get(`${dir}/${baseName}.${ext}`.toLowerCase());
    if (found) return `/${found}`;
  }
  return undefined;
}

/** Returns "/path" if the exact file exists in `public/`. */
export function findPublicFile(
  path: string,
  files: readonly string[] = PUBLIC_FILES,
): string | undefined {
  const wanted = path.replace(/^\/+/, "").toLowerCase();
  const found = files.find((file) => file.toLowerCase() === wanted);
  return found ? `/${found}` : undefined;
}

export type CertificateFileKind = "pdf" | "image";

export interface CertificateAssets {
  /** The certificate file, if one was added. */
  file?: { url: string; kind: CertificateFileKind };
  /** Thumbnail image. Falls back to the certificate itself when that is an image. */
  thumbnail?: string;
}

export function resolveCertificateAssets(
  id: string,
  files: readonly string[] = PUBLIC_FILES,
): CertificateAssets {
  const url = findPublicAsset("certificates", id, CERTIFICATE_EXTENSIONS, files);
  const file = url
    ? { url, kind: (url.toLowerCase().endsWith(".pdf") ? "pdf" : "image") as CertificateFileKind }
    : undefined;
  const thumb = findPublicAsset("certificates", `${id}-thumb`, IMAGE_EXTENSIONS, files);
  return { file, thumbnail: thumb ?? (file?.kind === "image" ? file.url : undefined) };
}

export function resolveProjectScreenshot(
  id: string,
  files: readonly string[] = PUBLIC_FILES,
): string | undefined {
  return findPublicAsset("projects", id, IMAGE_EXTENSIONS, files);
}

export function resolveCompanyLogo(
  id: string,
  files: readonly string[] = PUBLIC_FILES,
): string | undefined {
  return findPublicAsset("company-logos", id, ["svg", "webp", "png"], files);
}

export function resolveResume(
  file: string,
  files: readonly string[] = PUBLIC_FILES,
): string | undefined {
  return findPublicFile(`resume/${file}`, files);
}

/**
 * Images in `/Assets` are bundled by Vite (hashed file names, long-term caching).
 * The portfolio data refers to them by file name.
 */
const BUNDLED_ASSETS = import.meta.glob("/Assets/*.{png,jpg,jpeg,webp,avif,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function resolveBundledAsset(file: string): string | undefined {
  return BUNDLED_ASSETS[`/Assets/${file}`];
}
