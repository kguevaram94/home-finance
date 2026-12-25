import path from "node:path";

/** Approved Q-17 MIME allowlist. */
export const DOCUMENT_MIME_ALLOWLIST = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "text/csv",
]);

export const DOCUMENT_MAX_BYTES = 25 * 1024 * 1024;

export function getDocumentsDir(): string {
  return process.env.DOCUMENTS_DIR?.trim() || "/data/documents";
}

export function resolveStoredFilePath(storagePath: string): string {
  const base = path.resolve(getDocumentsDir());
  const resolved = path.resolve(base, storagePath);
  if (!resolved.startsWith(`${base}${path.sep}`) && resolved !== base) {
    throw new Error("Ruta de documento no permitida");
  }
  return resolved;
}