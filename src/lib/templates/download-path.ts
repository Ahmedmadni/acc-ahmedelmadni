const BUCKET_MARKER = "/template-files/";

/**
 * Returns the storage object name when a template's saved link points at the
 * private template-files bucket, or null for any other (external) link.
 */
export function templateStoragePath(fileUrl: string | null | undefined): string | null {
  if (!fileUrl) return null;
  let pathname: string;
  try {
    pathname = new URL(fileUrl).pathname;
  } catch {
    return null;
  }
  if (!pathname.includes("/storage/v1/object/")) return null;
  const at = pathname.indexOf(BUCKET_MARKER);
  if (at === -1) return null;
  const name = decodeURIComponent(pathname.slice(at + BUCKET_MARKER.length));
  if (!name || name.includes("..")) return null;
  return name;
}

/** Visitor-facing download link for a published template. */
export function templateDownloadHref(id: string): string {
  return `/api/public/templates/${id}/download`;
}
