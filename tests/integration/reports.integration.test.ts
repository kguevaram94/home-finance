import {
  CapitalReviewStatus,
  EvidenceType,
  OwnerCode,
  PrismaClient,
} from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { INITIAL_GAP_BEATRIZ_FAVOR_CENTS } from "@/lib/capital/gap";
import { buildReportsOverview } from "@/services/reports.service";
import { executeCapitalTransition } from "@/services/capital-concept.service";
import { recordExternalOwnerPayment } from "@/services/transaction-classification.service";
import { resetIntegrationDatabase } from "./helpers/db";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

describe.runIf(Boolean(databaseUrl))("reports overview (Q-19, Q-16, Q-21)", () => {
  let propertyId: string;
  let kevinId: string;
  let beatrizId: string;
  let bankAccountId: string;

  beforeAll(async () => {
    resetIntegrationDatabase();
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    kevinId = (
      await prisma!.user.findFirstOrThrow({ where: { code: OwnerCode.KEVIN } })
    ).id;
    beatrizId = (
      await prisma!.user.findFirstOrThrow({ where: { code: OwnerCode.BEATRIZ } })
    ).id;
    bankAccountId = (
      await prisma!.account.findFirstOrThrow({
        where: { propertyId, bankAccountKind: "JOINT" },
      })
    ).id;
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("separates book vs market equity (Q-16)", async () => {
    const report = await buildReportsOverview(propertyId);
    expect(report.bookVsMarketEquity.labels.book).toContain("coste");
    expect(report.bookVsMarketEquity.bookEquityNet).toMatch(/^\d+\.\d{2}$/);
    expect(report.bookVsMarketEquity.marketEquityNet).not.toBe(
      report.bookVsMarketEquity.bookEquityNet,
    );
    expect(report.bookVsMarketEquity.mortgageRemainingPrincipal).toBe(
      "252000.00",
    );
  });

  it("expense settlement does not change capital gap G (Q-21)", async () => {
    const before = await buildReportsOverview(propertyId);
    const gapBefore = before.capitalEqualization.equalizationGapG.beatrizFavorAmount;

    const category = await prisma!.expenseCategory.findFirstOrThrow({
      where: { propertyId, key: "utilities" },
    });

    await recordExternalOwnerPayment({
      propertyId,
      bankAccountId,
      ownerUserId: kevinId,
      amount: "120.00",
      bookingDate: "2026-11-01",
      description: "Pago externo luz",
      expenseCategoryId: category.id,
      actorUserId: kevinId,
    });

    const after = await buildReportsOverview(propertyId);
    expect(after.capitalEqualization.equalizationGapG.beatrizFavorAmount).toBe(
      gapBefore,
    );
    expect(after.expenseSettlement.netBeatrizOwesKevin).toBe("60.00");
    expect(after.expenseSettlement.isolatedFromCapitalGapG).toBe(true);
  });

  it("reconciles posted capital to ledger concepts", async () => {
    const concept = await prisma!.capitalConcept.create({
      data: {
        propertyId,
        attributedUserId: kevinId,
        conceptKey: `report-post-${Date.now()}`,
        label: "Test report capital",
        amount: "250.00",
        paymentDate: new Date("2026-09-01"),
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.DOCUMENT,
        documentReference: "T-REP",
        isInitialCapital: true,
      },
    });

    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-02",
      actorUserId: kevinId,
      actorCode: "KEVIN",
    });
    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-17",
      actorUserId: kevinId,
      actorCode: "KEVIN",
    });
    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-26",
      actorUserId: beatrizId,
      actorCode: "BEATRIZ",
    });
    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-41",
      actorUserId: kevinId,
      actorCode: "KEVIN",
    });

    const posted = await prisma!.capitalConcept.findUniqueOrThrow({
      where: { id: concept.id },
    });
    expect(posted.reviewStatus).toBe(CapitalReviewStatus.POSTED);

    const report = await buildReportsOverview(propertyId);
    expect(report.capitalEqualization.recognizedPosted.kevin).toBe("250.00");
    expect(report.capitalEqualization.equalizationGapG.initialBeatrizFavorAmount).toBe(
      (Number(INITIAL_GAP_BEATRIZ_FAVOR_CENTS) / 100).toFixed(2),
    );
    expect(report.capitalEqualization.equalizationGapG.beatrizFavorAmount).toBe(
      "-250.00",
    );
  });
});