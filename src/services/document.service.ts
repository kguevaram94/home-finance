import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import {
  DOCUMENT_MAX_BYTES,
  DOCUMENT_MIME_ALLOWLIST,
  getDocumentsDir,
  resolveStoredFilePath,
} from "@/lib/documents/config";

export class DocumentServiceError extends Error {
  readonly name = "DocumentServiceError";
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

const LINK_ENTITY_TYPES = new Set(["CapitalConcept", "BankTransaction"]);

export type DocumentListItem = {
  id: string;
  originalFilename: string;
  mimeType: string;
  byteSize: string;
  checksumSha256: string;
  uploadedAt: string;
  links: { entityType: string; entityId: string }[];
};

export async function listDocuments(
  propertyId: string,
): Promise<DocumentListItem[]> {
  const rows = await prisma.document.findMany({
    where: { propertyId, supersededByDocumentId: null },
    include: { links: true },
    orderBy: { uploadedAt: "desc" },
  });

  return rows.map((d) => ({
    id: d.id,
    originalFilename: d.originalFilename,
    mimeType: d.mimeType,
    byteSize: d.byteSize.toString(),
    checksumSha256: d.checksumSha256,
    uploadedAt: d.uploadedAt.toISOString(),
    links: d.links.map((l) => ({
      entityType: l.entityType,
      entityId: l.entityId,
    })),
  }));
}

export async function storeDocument(params: {
  propertyId: string;
  uploadedByUserId: string;
  file: Blob;
  originalFilename: string;
  mimeType: string;
  link?: { entityType: string; entityId: string } | null;
}): Promise<{ id: string; checksumSha256: string }> {
  const mime = params.mimeType.split(";")[0]?.trim() ?? "";
  if (!DOCUMENT_MIME_ALLOWLIST.has(mime)) {
    throw new DocumentServiceError(
      "MIME_NOT_ALLOWED",
      `Tipo MIME no permitido: ${params.mimeType}`,
    );
  }

  const buffer = Buffer.from(await params.file.arrayBuffer());
  if (buffer.byteLength > DOCUMENT_MAX_BYTES) {
    throw new DocumentServiceError(
      "FILE_TOO_LARGE",
      "El archivo supera el límite de 25 MB",
    );
  }
  if (buffer.byteLength === 0) {
    throw new DocumentServiceError("EMPTY_FILE", "El archivo está vacío");
  }

  const checksumSha256 = createHash("sha256").update(buffer).digest("hex");
  const ext = path.extname(params.originalFilename).slice(0, 32);
  const storagePath = `${randomUUID()}${ext}`;

  const dir = getDocumentsDir();
  await mkdir(dir, { recursive: true });
  const absolutePath = resolveStoredFilePath(storagePath);
  await writeFile(absolutePath, buffer);

  if (params.link) {
    if (!LINK_ENTITY_TYPES.has(params.link.entityType)) {
      throw new DocumentServiceError(
        "INVALID_LINK",
        "entityType debe ser CapitalConcept o BankTransaction",
      );
    }
  }

  const doc = await prisma.$transaction(async (tx) => {
    const created = await tx.document.create({
      data: {
        propertyId: params.propertyId,
        storagePath,
        originalFilename: path.basename(params.originalFilename),
        mimeType: mime,
        byteSize: BigInt(buffer.byteLength),
        checksumSha256,
        uploadedByUserId: params.uploadedByUserId,
      },
    });

    if (params.link) {
      await tx.documentLink.create({
        data: {
          documentId: created.id,
          entityType: params.link.entityType,
          entityId: params.link.entityId,
        },
      });
    }

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.uploadedByUserId,
        action: "DOCUMENT_UPLOAD",
        entityType: "Document",
        entityId: created.id,
        afterJson: {
          checksumSha256,
          mimeType: mime,
          byteSize: buffer.byteLength,
          link: params.link ?? null,
        },
      },
    });

    return created;
  });

  return { id: doc.id, checksumSha256 };
}

export async function readDocumentForDownload(
  propertyId: string,
  documentId: string,
): Promise<{
  buffer: Buffer;
  mimeType: string;
  originalFilename: string;
}> {
  const doc = await prisma.document.findFirst({
    where: { id: documentId, propertyId },
  });
  if (!doc) {
    throw new DocumentServiceError("NOT_FOUND", "Documento no encontrado");
  }

  const absolutePath = resolveStoredFilePath(doc.storagePath);
  const buffer = await readFile(absolutePath);

  const checksum = createHash("sha256").update(buffer).digest("hex");
  if (checksum !== doc.checksumSha256) {
    throw new DocumentServiceError(
      "CHECKSUM_MISMATCH",
      "El checksum del archivo no coincide con el registro",
    );
  }

  return {
    buffer,
    mimeType: doc.mimeType,
    originalFilename: doc.originalFilename,
  };
}