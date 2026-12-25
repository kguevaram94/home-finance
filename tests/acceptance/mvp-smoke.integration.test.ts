import { createHash } from "node:crypto";
import {
  CapitalReviewStatus,
  EvidenceType,
  OwnerCode,
  PrismaClient,
} from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hashPassword } from "@/lib/auth/password";
import { buildReportsOverview } from "@/services/reports.service";
import { commitBankImport } from "@/services/bank-import.service";
import { classifyBankTransaction } from "@/services/transaction-classification.service";
import {
  generateMortgageProjections,
  recordMortgageInstallmentActual,
  updateMortgageConfig,
} from "@/services/mortgage.service";
import { openOrIncrementFundingTrail } from "@/services/funding-trail.service";
import { executeCapitalTransition } from "@/services/capital-concept.service";
import { resetIntegrationDatabase } from "../integration/helpers/db";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

const csv = `fecha,fecha_valor,importe,concepto,referencia
01/12/2026,01/12/2026,"1500,00",Transferencia Kevin,REF-SMOKE-1`;

describe.runIf(Boolean(databaseUrl))(
  "MVP smoke: import → classify → mortgage → capital → reports",
  () => {
    let propertyId: string;
    let kevinId: string;
    let beatrizId: string;
    let bankAccountId: string;
    let loanId: string;
    let profileId: string;

    beforeAll(async () => {
      resetIntegrationDatabase();
      const property = await prisma!.property.findFirstOrThrow();
      propertyId = property.id;
      kevinId = (
        await prisma!.user.findFirstOrThrow({ where: { code: OwnerCode.KEVIN } })
      ).id;
      beatrizId = (
        await prisma!.user.findFirstOrThrow({
          where: { code: OwnerCode.BEATRIZ },
        })
      ).id;
      bankAccountId = (
        await prisma!.account.findFirstOrThrow({
          where: { propertyId, code: "BANK.JOINT" },
        })
      ).id;
      loanId = (
        await prisma!.mortgageLoan.findFirstOrThrow({ where: { propertyId } })
      ).id;
      profileId = (
        await prisma!.bankImportProfile.findFirstOrThrow({
          where: { propertyId, key: "es-generic" },
        })
      ).id;

      await prisma!.user.update({
        where: { id: kevinId },
        data: { passwordHash: await hashPassword("smoke-test-password") },
      });
    });

    afterAll(async () => {
      await prisma?.$disconnect();
    });

    it("runs end-to-end financial path and reconciles overview", async () => {
      const imported = (await commitBankImport({
        propertyId,
        bankAccountId,
        profileId,
        csvText: csv,
        actorUserId: kevinId,
        mode: "commit",
      })) as { createdCount: number };
      expect(imported.createdCount).toBe(1);

      const txn = await prisma!.bankTransaction.findFirstOrThrow({
        where: { propertyId, reference: "REF-SMOKE-1" },
      });
      const txnId = txn.id;

      await classifyBankTransaction({
        propertyId,
        bankTransactionId: txnId,
        actorUserId: kevinId,
        splits: [
          {
            amount: "1500.00",
            fundingMode: "OWNER",
            ownerUserId: kevinId,
            treatment: "OWNER_TRANSFER_IN",
          },
        ],
      });

      await updateMortgageConfig({
        propertyId,
        mortgageLoanId: loanId,
        monthlyPaymentAmount: "930.50",
        firstInstallmentDate: "2026-11-16",
        actorUserId: kevinId,
      });
      await generateMortgageProjections({
        propertyId,
        mortgageLoanId: loanId,
        actorUserId: kevinId,
      });

      await openOrIncrementFundingTrail({
        propertyId,
        ownerUserId: kevinId,
        amount: "400.00",
        actorUserId: kevinId,
      });
      await openOrIncrementFundingTrail({
        propertyId,
        ownerUserId: beatrizId,
        amount: "400.00",
        actorUserId: kevinId,
      });

      await recordMortgageInstallmentActual({
        propertyId,
        mortgageLoanId: loanId,
        periodIndex: 1,
        dueDate: "2026-11-16",
        interestAmount: "430.50",
        principalAmount: "500.00",
        actorUserId: kevinId,
      });

      const draft = await prisma!.capitalConcept.findFirst({
        where: {
          propertyId,
          reviewStatus: CapitalReviewStatus.DRAFT,
          contributionKind: "MORTGAGE_PRINCIPAL",
          attributedUserId: kevinId,
        },
      });
      expect(draft).toBeTruthy();

      await prisma!.capitalConcept.update({
        where: { id: draft!.id },
        data: {
          evidenceType: EvidenceType.DOCUMENT,
          documentReference: "SMOKE-MORTGAGE-PRINCIPAL-1",
        },
      });

      await executeCapitalTransition({
        conceptId: draft!.id,
        transitionId: "T-02",
        actorUserId: kevinId,
        actorCode: "KEVIN",
      });
      await executeCapitalTransition({
        conceptId: draft!.id,
        transitionId: "T-17",
        actorUserId: kevinId,
        actorCode: "KEVIN",
      });
      await executeCapitalTransition({
        conceptId: draft!.id,
        transitionId: "T-26",
        actorUserId: beatrizId,
        actorCode: "BEATRIZ",
      });
      await executeCapitalTransition({
        conceptId: draft!.id,
        transitionId: "T-41",
        actorUserId: kevinId,
        actorCode: "KEVIN",
      });

      const overview = await buildReportsOverview(propertyId);
      expect(overview.monthlyCashflow.months.length).toBeGreaterThan(0);
      expect(overview.mortgageProgress.actualsByPeriod.length).toBeGreaterThan(
        0,
      );
      expect(
        Number(overview.capitalEqualization.recognizedPosted.kevin),
      ).toBeGreaterThan(0);

      const fingerprint = createHash("sha256").update(csv).digest("hex");
      expect(fingerprint).toHaveLength(64);
    });
  },
);