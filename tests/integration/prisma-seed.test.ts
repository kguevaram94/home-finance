import { PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const databaseUrl = process.env.DATABASE_URL;

const prisma = databaseUrl ? new PrismaClient() : null;

/** Catalog keys from `prisma/seed.ts` INITIAL_CAPITAL_SEED (version 1). */
const SEEDED_INITIAL_CONCEPT_KEYS = [
  "kevin-arras",
  "kevin-tasacion",
  "kevin-broker-hipotecario",
  "kevin-inmobiliaria",
  "beatriz-inmobiliaria",
  "beatriz-gnr",
  "beatriz-entrada-no-financiada",
  "beatriz-itp",
  "beatriz-seguros-primer-ano",
] as const;

function runSeed(): void {
  execSync("npm run db:seed", {
    stdio: "pipe",
    env: process.env,
  });
}

describe.runIf(Boolean(databaseUrl))("prisma seed integration", () => {
  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    runSeed();
    runSeed();
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("seeds two co-owners and one property", async () => {
    const users = await prisma!.user.findMany();
    const properties = await prisma!.property.findMany();
    expect(users).toHaveLength(2);
    expect(properties).toHaveLength(1);
    expect(properties[0]?.name).toBe("Málaga");
    expect(properties[0]?.purchasePrice?.toFixed(2)).toBe("280000.00");
  });

  it("seeds nine expense categories and income catalog with default inflow", async () => {
    const property = await prisma!.property.findFirstOrThrow();
    const expenseCount = await prisma!.expenseCategory.count({
      where: { propertyId: property.id },
    });
    const defaultIncome = await prisma!.incomeCategory.findFirst({
      where: { propertyId: property.id, isDefault: true },
    });
    expect(expenseCount).toBe(9);
    expect(defaultIncome?.key).toBe("unclassified_inflow");
  });

  it("keeps initial capital concepts in DRAFT without journal entries", async () => {
    const property = await prisma!.property.findFirstOrThrow();
    const concepts = await prisma!.capitalConcept.findMany({
      where: {
        propertyId: property.id,
        version: 1,
        conceptKey: { in: [...SEEDED_INITIAL_CONCEPT_KEYS] },
      },
    });
    expect(concepts).toHaveLength(9);
    expect(concepts.every((c) => c.reviewStatus === "DRAFT")).toBe(true);
    expect(concepts.every((c) => c.recognitionJournalEntryId === null)).toBe(
      true,
    );
    const linkedJournals = await prisma!.journalEntry.count({
      where: {
        capitalRecognitions: {
          some: { id: { in: concepts.map((c) => c.id) } },
        },
      },
    });
    expect(linkedJournals).toBe(0);
  });

  it("seeds mortgage reference without invented installment", async () => {
    const loan = await prisma!.mortgageLoan.findFirstOrThrow();
    expect(loan.initialPrincipal.toFixed(2)).toBe("252000.00");
    expect(loan.annualInterestRate.toFixed(6)).toBe("0.020500");
    expect(loan.termMonths).toBe(360);
    expect(loan.monthlyPaymentAmount).toBeNull();
    expect(loan.paymentDay).toBeNull();
    expect(loan.firstInstallmentDate).toBeNull();
  });

  it("seeds equalization policy and residual counters starting with Kevin", async () => {
    const property = await prisma!.property.findFirstOrThrow();
    const policy = await prisma!.equalizationPolicy.findFirst({
      where: { propertyId: property.id, status: "ACTIVE" },
    });
    expect(policy?.policyType).toBe("MONTHLY_NET_DIFFERENCE");
    expect(policy?.parameters).toMatchObject({
      monthlyDifference: "200.00",
      favoredOwner: "KEVIN",
    });

    const sequences = await prisma!.residualSequenceState.findMany({
      where: { propertyId: property.id },
    });
    expect(sequences).toHaveLength(3);
    expect(sequences.every((s) => s.nextRecipient === "KEVIN")).toBe(true);
  });

  it("maintains FK integrity for property membership", async () => {
    const memberships = await prisma!.propertyOwner.findMany({
      include: { user: true, property: true },
    });
    expect(memberships).toHaveLength(2);
    expect(new Set(memberships.map((m) => m.propertyId)).size).toBe(1);
  });
});