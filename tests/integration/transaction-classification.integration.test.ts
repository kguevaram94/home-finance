import { OwnerCode, PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { classifyBankTransaction } from "@/services/transaction-classification.service";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

describe.runIf(Boolean(databaseUrl))("transaction classification", () => {
  let propertyId: string;
  let kevinId: string;
  let bankAccountId: string;

  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    execSync("npm run db:seed", { stdio: "pipe", env: process.env });
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    const kevin = await prisma!.user.findFirstOrThrow({
      where: { code: OwnerCode.KEVIN },
    });
    kevinId = kevin.id;
    const account = await prisma!.account.findFirstOrThrow({
      where: { propertyId, code: "BANK.JOINT" },
    });
    bankAccountId = account.id;
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("opens funding trail on owner_transfer_in", async () => {
    const txn = await prisma!.bankTransaction.create({
      data: {
        propertyId,
        bankAccountId,
        bookingDate: new Date("2026-12-21"),
        direction: "CREDIT",
        amount: "2000.00",
        description: "Transferencia personal Kevin",
        status: "IMPORTED",
      },
    });

    await classifyBankTransaction({
      propertyId,
      bankTransactionId: txn.id,
      actorUserId: kevinId,
      splits: [
        {
          amount: "2000.00",
          fundingMode: "OWNER",
          ownerUserId: kevinId,
          treatment: "OWNER_TRANSFER_IN",
        },
      ],
    });

    const trail = await prisma!.fundingTrail.findFirst({
      where: {
        propertyId,
        ownerUserId: kevinId,
        sourceBankTransactionId: txn.id,
      },
    });
    expect(trail?.remainingAmount.toFixed(2)).toBe("2000.00");
  });
});