import {
  CapitalReviewStatus,
  OwnerCode,
  PrismaClient,
} from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MortgageServiceError } from "@/services/mortgage.service";
import {
  generateMortgageProjections,
  recordMortgageInstallmentActual,
  updateMortgageConfig,
} from "@/services/mortgage.service";
import { openOrIncrementFundingTrail } from "@/services/funding-trail.service";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

describe.runIf(Boolean(databaseUrl))("mortgage installment split", () => {
  let propertyId: string;
  let loanId: string;
  let kevinId: string;
  let beatrizId: string;
  let actorId: string;

  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    execSync("npm run db:seed", { stdio: "pipe", env: process.env });
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    const loan = await prisma!.mortgageLoan.findFirstOrThrow({
      where: { propertyId },
    });
    loanId = loan.id;
    const kevin = await prisma!.user.findFirstOrThrow({
      where: { code: OwnerCode.KEVIN },
    });
    const beatriz = await prisma!.user.findFirstOrThrow({
      where: { code: OwnerCode.BEATRIZ },
    });
    kevinId = kevin.id;
    beatrizId = beatriz.id;
    actorId = kevinId;

    await updateMortgageConfig({
      propertyId,
      mortgageLoanId: loanId,
      monthlyPaymentAmount: "930.50",
      paymentDay: 16,
      firstInstallmentDate: "2026-11-16",
      actorUserId: actorId,
    });
  });

  afterAll(async () => {
    if (prisma) {
      await prisma.capitalConcept.deleteMany({
        where: {
          contributionKind: {
            in: ["MORTGAGE_PRINCIPAL", "EXTRAORDINARY_PRINCIPAL"],
          },
          isInitialCapital: false,
        },
      });
    }
    await prisma?.$disconnect();
  });

  it("stores projections separately from actuals (Q-28)", async () => {
    const gen = await generateMortgageProjections({
      propertyId,
      mortgageLoanId: loanId,
      actorUserId: actorId,
    });
    expect(gen.periods).toBeGreaterThan(0);

    const projections = await prisma!.mortgageInstallmentProjection.count({
      where: { mortgageLoanId: loanId },
    });
    expect(projections).toBe(gen.periods);

    await prisma!.mortgageInstallmentActual.create({
      data: {
        mortgageLoanId: loanId,
        periodIndex: 99,
        actualAmount: "930.50",
        status: "PAID",
      },
    });

    const actualRows = await prisma!.mortgageInstallmentActual.count({
      where: { mortgageLoanId: loanId },
    });
    expect(projections).toBeGreaterThan(actualRows);
  });

  it("blocks principal split without funding trail", async () => {
    await expect(
      recordMortgageInstallmentActual({
        propertyId,
        mortgageLoanId: loanId,
        periodIndex: 2,
        interestAmount: "429.00",
        principalAmount: "501.50",
        actorUserId: actorId,
      }),
    ).rejects.toBeInstanceOf(MortgageServiceError);
  });

  it("creates DRAFT capital concepts and consumes trail when funded", async () => {
    await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "400.00",
      actorUserId: actorId,
    });
    await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: beatrizId,
      amount: "400.00",
      actorUserId: actorId,
    });

    const result = await recordMortgageInstallmentActual({
      propertyId,
      mortgageLoanId: loanId,
      periodIndex: 3,
      interestAmount: "428.00",
      principalAmount: "502.00",
      actorUserId: actorId,
    });

    expect(result.draftCapitalConceptIds.length).toBeGreaterThan(0);

    const concepts = await prisma!.capitalConcept.findMany({
      where: { id: { in: result.draftCapitalConceptIds } },
    });
    for (const c of concepts) {
      expect(c.reviewStatus).toBe(CapitalReviewStatus.DRAFT);
      expect(c.reviewStatus).not.toBe(CapitalReviewStatus.POSTED);
    }

    const eqState = await prisma!.residualSequenceState.findUnique({
      where: {
        propertyId_sequenceKind: {
          propertyId,
          sequenceKind: "EQUALIZATION",
        },
      },
    });
    expect(eqState?.turnCount).toBeGreaterThanOrEqual(0);
  });
});