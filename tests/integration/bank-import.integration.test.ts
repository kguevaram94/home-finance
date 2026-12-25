import { PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { commitBankImport } from "@/services/bank-import.service";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

const csv = `fecha,fecha_valor,importe,concepto,referencia
20/12/2026,20/12/2026,"250,00",Nómina conjunta,IMP-T4-001`;

describe.runIf(Boolean(databaseUrl))("bank import", () => {
  let propertyId: string;
  let bankAccountId: string;
  let profileId: string;
  let actorId: string;

  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    execSync("npm run db:seed", { stdio: "pipe", env: process.env });
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    const account = await prisma!.account.findFirstOrThrow({
      where: { propertyId, code: "BANK.JOINT" },
    });
    bankAccountId = account.id;
    const profile = await prisma!.bankImportProfile.findFirstOrThrow({
      where: { propertyId, key: "es-generic" },
    });
    profileId = profile.id;
    const user = await prisma!.user.findFirstOrThrow();
    actorId = user.id;
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("skips duplicates on re-import without override", async () => {
    const first = (await commitBankImport({
      propertyId,
      bankAccountId,
      profileId,
      csvText: csv,
      actorUserId: actorId,
      mode: "commit",
    })) as { createdCount: number };
    expect(first.createdCount).toBe(1);

    const second = (await commitBankImport({
      propertyId,
      bankAccountId,
      profileId,
      csvText: csv,
      actorUserId: actorId,
      mode: "commit",
    })) as { createdCount: number; skippedCount: number };
    expect(second.createdCount).toBe(0);
    expect(second.skippedCount).toBe(1);

    const txCount = await prisma!.bankTransaction.count({
      where: { bankAccountId, reference: "IMP-T4-001" },
    });
    expect(txCount).toBe(1);
  });

  it("logs audit when override imports duplicate row", async () => {
    const before = await prisma!.bankTransaction.count({
      where: { bankAccountId, reference: "IMP-T4-001" },
    });

    const result = (await commitBankImport({
      propertyId,
      bankAccountId,
      profileId,
      csvText: csv,
      actorUserId: actorId,
      mode: "commit",
      overrideDuplicate: true,
      overrideReason: "Segundo movimiento genuino verificado",
    })) as { createdCount: number };

    expect(result.createdCount).toBe(1);

    const audit = await prisma!.auditLog.findFirst({
      where: { action: "BANK_IMPORT_DUPLICATE_OVERRIDE" },
      orderBy: { at: "desc" },
    });
    expect(audit?.reason).toContain("genuino");

    const after = await prisma!.bankTransaction.count({
      where: { bankAccountId, reference: "IMP-T4-001" },
    });
    expect(after).toBe(before + 1);
  });
});