import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { OwnerCode, PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  readDocumentForDownload,
  storeDocument,
} from "@/services/document.service";
import { DocumentServiceError } from "@/services/document.service";
import { resetIntegrationDatabase } from "./helpers/db";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

describe.runIf(Boolean(databaseUrl))("document storage (Q-17)", () => {
  let propertyId: string;
  let userId: string;
  let tempDir: string;
  const previousDir = process.env.DOCUMENTS_DIR;

  beforeAll(async () => {
    resetIntegrationDatabase();
    tempDir = await mkdtemp(path.join(os.tmpdir(), "hf-docs-"));
    process.env.DOCUMENTS_DIR = tempDir;
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    userId = (
      await prisma!.user.findFirstOrThrow({ where: { code: OwnerCode.KEVIN } })
    ).id;
  });

  afterAll(async () => {
    process.env.DOCUMENTS_DIR = previousDir;
    await rm(tempDir, { recursive: true, force: true });
    await prisma?.$disconnect();
  });

  it("stores file with SHA-256 and allows download", async () => {
    const payload = Buffer.from("hola documento de prueba");
    const blob = new Blob([payload], { type: "text/plain" });
    await expect(
      storeDocument({
        propertyId,
        uploadedByUserId: userId,
        file: blob,
        originalFilename: "test.txt",
        mimeType: "text/plain",
      }),
    ).rejects.toBeInstanceOf(DocumentServiceError);

    const csv = new Blob([payload], { type: "text/csv" });
    const stored = await storeDocument({
      propertyId,
      uploadedByUserId: userId,
      file: csv,
      originalFilename: "extracto.csv",
      mimeType: "text/csv",
    });

    const { buffer, originalFilename } = await readDocumentForDownload(
      propertyId,
      stored.id,
    );
    expect(buffer.equals(payload)).toBe(true);
    expect(originalFilename).toBe("extracto.csv");
  });

  it("rejects files larger than 25 MB", async () => {
    const big = new Uint8Array(25 * 1024 * 1024 + 1);
    const blob = new Blob([big], { type: "application/pdf" });
    await expect(
      storeDocument({
        propertyId,
        uploadedByUserId: userId,
        file: blob,
        originalFilename: "big.pdf",
        mimeType: "application/pdf",
      }),
    ).rejects.toMatchObject({ code: "FILE_TOO_LARGE" });
  });

  it("checksum mismatch surfaces on tampered file", async () => {
    const payload = Buffer.from("integridad");
    const stored = await storeDocument({
      propertyId,
      uploadedByUserId: userId,
      file: new Blob([payload], { type: "text/csv" }),
      originalFilename: "tamper.csv",
      mimeType: "text/csv",
    });
    const doc = await prisma!.document.findUniqueOrThrow({
      where: { id: stored.id },
    });
    const diskPath = path.join(tempDir, doc.storagePath);
    await readFile(diskPath);
    const { writeFile } = await import("node:fs/promises");
    await writeFile(diskPath, Buffer.from("alterado"));
    await expect(
      readDocumentForDownload(propertyId, stored.id),
    ).rejects.toMatchObject({ code: "CHECKSUM_MISMATCH" });
  });
});