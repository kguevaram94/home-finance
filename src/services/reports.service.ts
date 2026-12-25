import {
  BankTransactionStatus,
  CapitalReviewStatus,
  FundingMode,
  FundingTrailStatus,
  OwnerCode,
  PolicyRecordStatus,
  Prisma,
  SplitTreatment,
} from "@prisma/client";
import Decimal from "decimal.js";
import {
  computeExpenseSettlement,
  type ExpenseSettlementPayer,
} from "@/domain/expense-settlement";
import { fromCents, toCents } from "@/domain/money";
import {
  splitFiftyFifty,
  type ResidualSequenceState,
} from "@/domain/rounding";
import {
  computeGapBeatrizFavorCents,
  INITIAL_GAP_BEATRIZ_FAVOR_CENTS,
} from "@/lib/capital/gap";
import { centsToApiString, decimalToApiString } from "@/lib/format";
import { prisma } from "@/lib/db";

const SETTLEMENT_TREATMENTS: SplitTreatment[] = [
  SplitTreatment.EXPENSE,
  SplitTreatment.MORTGAGE_INTEREST,
  SplitTreatment.EXTERNAL_OWNER_PAYMENT,
];

function monthKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

async function resolveOwnerIds(): Promise<{
  kevinId: string;
  beatrizId: string;
}> {
  const owners = await prisma.user.findMany({
    where: { code: { in: [OwnerCode.KEVIN, OwnerCode.BEATRIZ] } },
    select: { id: true, code: true },
  });
  const kevin = owners.find((o) => o.code === OwnerCode.KEVIN)!;
  const beatriz = owners.find((o) => o.code === OwnerCode.BEATRIZ)!;
  return { kevinId: kevin.id, beatrizId: beatriz.id };
}

async function sumCapitalByStatus(
  propertyId: string,
  statuses: CapitalReviewStatus[],
): Promise<Record<OwnerCode, Prisma.Decimal>> {
  const rows = await prisma.capitalConcept.groupBy({
    by: ["attributedUserId"],
    where: { propertyId, reviewStatus: { in: statuses } },
    _sum: { amount: true },
  });
  const owners = await resolveOwnerIds();
  const result = {
    [OwnerCode.KEVIN]: new Prisma.Decimal(0),
    [OwnerCode.BEATRIZ]: new Prisma.Decimal(0),
  };
  for (const row of rows) {
    const amount = row._sum.amount ?? new Prisma.Decimal(0);
    if (row.attributedUserId === owners.kevinId) {
      result[OwnerCode.KEVIN] = amount;
    }
    if (row.attributedUserId === owners.beatrizId) {
      result[OwnerCode.BEATRIZ] = amount;
    }
  }
  return result;
}

async function computeMortgagePrincipalPaid(
  propertyId: string,
  mortgageLoanId: string,
): Promise<Prisma.Decimal> {
  const audits = await prisma.auditLog.findMany({
    where: {
      propertyId,
      action: "MORTGAGE_INSTALLMENT_ACTUAL",
    },
    select: { afterJson: true },
  });
  let totalCents = 0n;
  for (const row of audits) {
    const json = row.afterJson as {
      eq8?: { kevin?: string; beatriz?: string };
    } | null;
    if (!json?.eq8) continue;
    const k = json.eq8.kevin ? BigInt(json.eq8.kevin) : 0n;
    const b = json.eq8.beatriz ? BigInt(json.eq8.beatriz) : 0n;
    totalCents += k + b;
  }

  const extraordinary = await prisma.extraordinaryRepayment.aggregate({
    where: { mortgageLoan: { propertyId, id: mortgageLoanId } },
    _sum: { amount: true },
  });

  const extra = extraordinary._sum.amount ?? new Prisma.Decimal(0);
  const fromInstallments = new Prisma.Decimal(totalCents.toString()).div(100);
  return fromInstallments.plus(extra);
}

async function resolveSharePercents(
  propertyId: string,
  expenseCategoryId: string | null,
  bookingDate: Date,
): Promise<{ kevin: Decimal; beatriz: Decimal }> {
  if (!expenseCategoryId) {
    return { kevin: new Decimal(50), beatriz: new Decimal(50) };
  }
  const rule = await prisma.allocationRule.findFirst({
    where: {
      propertyId,
      expenseCategoryId,
      effectiveFrom: { lte: bookingDate },
      OR: [{ effectiveTo: null }, { effectiveTo: { gt: bookingDate } }],
    },
    orderBy: { effectiveFrom: "desc" },
    include: {
      shares: {
        include: { owner: { select: { code: true } } },
      },
    },
  });
  if (!rule || rule.shares.length === 0) {
    return { kevin: new Decimal(50), beatriz: new Decimal(50) };
  }
  let kevin = new Decimal(0);
  let beatriz = new Decimal(0);
  for (const s of rule.shares) {
    if (s.owner.code === OwnerCode.KEVIN) kevin = new Decimal(s.sharePercent.toString());
    if (s.owner.code === OwnerCode.BEATRIZ) beatriz = new Decimal(s.sharePercent.toString());
  }
  return { kevin, beatriz };
}

export async function buildReportsOverview(propertyId: string) {
  const property = await prisma.property.findFirstOrThrow({
    where: { id: propertyId },
  });
  const { kevinId, beatrizId } = await resolveOwnerIds();
  const gapCents = await computeGapBeatrizFavorCents(propertyId);

  const posted = await sumCapitalByStatus(propertyId, [
    CapitalReviewStatus.POSTED,
  ]);
  const unpostedDraft = await sumCapitalByStatus(propertyId, [
    CapitalReviewStatus.DRAFT,
  ]);
  const unpostedInReview = await sumCapitalByStatus(propertyId, [
    CapitalReviewStatus.PENDING_EVIDENCE,
    CapitalReviewStatus.PENDING_APPROVAL,
    CapitalReviewStatus.PARTIALLY_APPROVED,
  ]);
  const unpostedApproved = await sumCapitalByStatus(propertyId, [
    CapitalReviewStatus.APPROVED,
  ]);

  const policy = await prisma.equalizationPolicy.findFirst({
    where: {
      propertyId,
      status: PolicyRecordStatus.ACTIVE,
      policyType: "MONTHLY_NET_DIFFERENCE",
    },
    orderBy: { effectiveFrom: "desc" },
  });
  const dTarget =
    policy && typeof policy.parameters === "object" && policy.parameters !== null
      ? String(
          (policy.parameters as { dTargetEur?: string }).dTargetEur ?? "200.00",
        )
      : "200.00";

  const trails = await prisma.fundingTrail.findMany({
    where: {
      propertyId,
      status: { in: [FundingTrailStatus.OPEN, FundingTrailStatus.CONSUMED] },
    },
    include: { owner: { select: { code: true, displayName: true } } },
  });

  const trailsByOwner = {
    kevin: { openRemaining: "0.00", originalTotal: "0.00" },
    beatriz: { openRemaining: "0.00", originalTotal: "0.00" },
  };
  for (const t of trails) {
    const key = t.owner.code === OwnerCode.KEVIN ? "kevin" : "beatriz";
    if (t.status === FundingTrailStatus.OPEN) {
      trailsByOwner[key].openRemaining = new Prisma.Decimal(
        trailsByOwner[key].openRemaining,
      )
        .plus(t.remainingAmount)
        .toFixed(2);
    }
    trailsByOwner[key].originalTotal = new Prisma.Decimal(
      trailsByOwner[key].originalTotal,
    )
      .plus(t.originalAmount)
      .toFixed(2);
  }

  const gapClosed = INITIAL_GAP_BEATRIZ_FAVOR_CENTS - gapCents;
  const progressPercent =
    INITIAL_GAP_BEATRIZ_FAVOR_CENTS > 0n
      ? Number((gapClosed * 10000n) / INITIAL_GAP_BEATRIZ_FAVOR_CENTS) / 100
      : 100;

  const loan = await prisma.mortgageLoan.findFirst({
    where: { propertyId },
    include: {
      installmentProjections: { orderBy: { periodIndex: "asc" } },
      installmentActuals: { orderBy: { periodIndex: "asc" } },
    },
  });

  const principalPaid = loan
    ? await computeMortgagePrincipalPaid(propertyId, loan.id)
    : new Prisma.Decimal(0);
  const initialMortgage = loan?.initialPrincipal ?? new Prisma.Decimal(252000);
  const remainingMortgage = initialMortgage.minus(principalPaid);
  if (remainingMortgage.lt(0)) {
    throw new Error("remaining mortgage principal cannot be negative");
  }

  const purchasePrice = property.purchasePrice ?? new Prisma.Decimal(280000);
  const marketValuation = property.valuation ?? null;

  const bookEquity = purchasePrice.minus(remainingMortgage);
  const marketEquity =
    marketValuation !== null
      ? marketValuation.minus(remainingMortgage)
      : null;

  const expenseSeqRow = await prisma.residualSequenceState.findUnique({
    where: {
      propertyId_sequenceKind: {
        propertyId,
        sequenceKind: "EXPENSE_50_50",
      },
    },
  });
  let expenseSeq: ResidualSequenceState = {
    kind: "expense_50_50",
    assignedCount: expenseSeqRow?.turnCount ?? 0,
  };

  const splits = await prisma.bankTransactionSplit.findMany({
    where: {
      bankTransaction: {
        propertyId,
        status: {
          in: [
            BankTransactionStatus.CLASSIFIED,
            BankTransactionStatus.POSTED,
            BankTransactionStatus.RECONCILED,
          ],
        },
      },
      treatment: { in: SETTLEMENT_TREATMENTS },
      supersededBySplitId: null,
    },
    include: {
      bankTransaction: {
        select: {
          bookingDate: true,
          direction: true,
        },
      },
    },
  });

  const settlementLines = [];
  for (const split of splits) {
    const amountCents = BigInt(split.amount.mul(100).toFixed(0));
    const percents = await resolveSharePercents(
      propertyId,
      split.expenseCategoryId,
      split.bankTransaction.bookingDate,
    );
    const kevinShareDec = split.amount.times(percents.kevin).div(100);
    let kevinShareCents = BigInt(
      kevinShareDec.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).mul(100).toFixed(0),
    );
    let beatrizShareCents = amountCents - kevinShareCents;
    if (kevinShareCents + beatrizShareCents !== amountCents) {
      const fifty = splitFiftyFifty(
        fromCents(amountCents),
        "expense_50_50",
        expenseSeq,
      );
      expenseSeq = fifty.nextState;
      kevinShareCents = toCents(fifty.ownerA);
      beatrizShareCents = toCents(fifty.ownerB);
    }

    let payer: ExpenseSettlementPayer = "JOINT";
    if (split.fundingMode === FundingMode.OWNER && split.fundingOwnerUserId) {
      payer =
        split.fundingOwnerUserId === kevinId ? "KEVIN" : "BEATRIZ";
    } else if (
      split.fundingMode === FundingMode.EXTERNAL ||
      split.treatment === SplitTreatment.EXTERNAL_OWNER_PAYMENT
    ) {
      if (split.fundingOwnerUserId === kevinId) payer = "KEVIN";
      else if (split.fundingOwnerUserId === beatrizId) payer = "BEATRIZ";
      else payer = "JOINT";
    } else if (split.fundingMode === FundingMode.JOINT_POOL) {
      payer = "JOINT";
    } else if (split.fundingMode === FundingMode.UNATTRIBUTED) {
      payer = "JOINT";
    }

    settlementLines.push({
      amountCents,
      kevinShareCents,
      beatrizShareCents,
      payer,
    });
  }

  const settlement = computeExpenseSettlement(settlementLines);

  const transactions = await prisma.bankTransaction.findMany({
    where: {
      propertyId,
      status: {
        in: [
          BankTransactionStatus.CLASSIFIED,
          BankTransactionStatus.POSTED,
          BankTransactionStatus.RECONCILED,
        ],
      },
    },
    include: {
      splits: {
        where: { supersededBySplitId: null },
        include: {
          expenseCategory: { select: { key: true } },
          incomeCategory: { select: { key: true } },
        },
      },
    },
  });

  type MonthBucket = {
    inflows: Record<string, Prisma.Decimal>;
    outflows: Record<string, Prisma.Decimal>;
  };
  const months = new Map<string, MonthBucket>();

  const ensureMonth = (key: string): MonthBucket => {
    let bucket = months.get(key);
    if (!bucket) {
      bucket = { inflows: {}, outflows: {} };
      months.set(key, bucket);
    }
    return bucket;
  };

  for (const txn of transactions) {
    const key = monthKey(txn.bookingDate);
    const bucket = ensureMonth(key);
    if (txn.splits.length === 0) continue;
    for (const split of txn.splits) {
      const catKey =
        txn.direction === "CREDIT"
          ? (split.incomeCategory?.key ?? "unclassified_inflow")
          : (split.expenseCategory?.key ?? "unclassified_outflow");
      const map =
        txn.direction === "CREDIT" ? bucket.inflows : bucket.outflows;
      const prev = map[catKey] ?? new Prisma.Decimal(0);
      map[catKey] = prev.plus(split.amount);
    }
  }

  const monthlyCashflow = [...months.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      inflows: Object.fromEntries(
        Object.entries(data.inflows).map(([k, v]) => [k, decimalToApiString(v)]),
      ),
      outflows: Object.fromEntries(
        Object.entries(data.outflows).map(([k, v]) => [k, decimalToApiString(v)]),
      ),
      totalInflow: decimalToApiString(
        Object.values(data.inflows).reduce(
          (s, v) => s.plus(v),
          new Prisma.Decimal(0),
        ),
      ),
      totalOutflow: decimalToApiString(
        Object.values(data.outflows).reduce(
          (s, v) => s.plus(v),
          new Prisma.Decimal(0),
        ),
      ),
    }));

  let cumulativeInterestActual = new Prisma.Decimal(0);
  let cumulativePrincipalActual = new Prisma.Decimal(0);
  const mortgageActualsByPeriod: {
    periodIndex: number;
    interest: string;
    principal: string;
    payment: string;
    status: string;
  }[] = [];

  if (loan) {
    for (const actual of loan.installmentActuals) {
      if (actual.status !== "PAID" && actual.status !== "PARTIALLY_PAID") {
        continue;
      }
      const audit = await prisma.auditLog.findFirst({
        where: {
          propertyId,
          entityType: "MortgageInstallmentActual",
          entityId: actual.id,
        },
        orderBy: { at: "desc" },
      });
      const json = audit?.afterJson as {
        interest50_50?: { kevin?: string; beatriz?: string };
        eq8?: { kevin?: string; beatriz?: string };
      } | null;
      const interestCents = json?.interest50_50
        ? BigInt(json.interest50_50.kevin ?? "0") +
          BigInt(json.interest50_50.beatriz ?? "0")
        : 0n;
      const principalCents = json?.eq8
        ? BigInt(json.eq8.kevin ?? "0") + BigInt(json.eq8.beatriz ?? "0")
        : 0n;
      const interest = new Prisma.Decimal(interestCents.toString()).div(100);
      const principal = new Prisma.Decimal(principalCents.toString()).div(100);
      cumulativeInterestActual = cumulativeInterestActual.plus(interest);
      cumulativePrincipalActual = cumulativePrincipalActual.plus(principal);
      mortgageActualsByPeriod.push({
        periodIndex: actual.periodIndex,
        interest: interest.toFixed(2),
        principal: principal.toFixed(2),
        payment: actual.actualAmount?.toFixed(2) ?? "0.00",
        status: actual.status,
      });
    }
  }

  const latestVersion = loan?.scheduleVersion ?? 0;
  const projections =
    loan?.installmentProjections.filter(
      (p) => p.scheduleVersion === latestVersion,
    ) ?? [];
  let cumulativeInterestProjection = new Prisma.Decimal(0);
  let cumulativePrincipalProjection = new Prisma.Decimal(0);
  const mortgageProjectionSample = projections.slice(0, 24).map((p) => {
    cumulativeInterestProjection = cumulativeInterestProjection.plus(
      p.interestAmount,
    );
    cumulativePrincipalProjection = cumulativePrincipalProjection.plus(
      p.principalAmount,
    );
    return {
      periodIndex: p.periodIndex,
      interest: decimalToApiString(p.interestAmount),
      principal: decimalToApiString(p.principalAmount),
      payment: decimalToApiString(p.paymentAmount),
      closingPrincipal: decimalToApiString(p.closingPrincipal),
    };
  });

  return {
    capitalEqualization: {
      recognizedPosted: {
        kevin: decimalToApiString(posted[OwnerCode.KEVIN]),
        beatriz: decimalToApiString(posted[OwnerCode.BEATRIZ]),
      },
      unpostedSeparate: {
        draft: {
          kevin: decimalToApiString(unpostedDraft[OwnerCode.KEVIN]),
          beatriz: decimalToApiString(unpostedDraft[OwnerCode.BEATRIZ]),
        },
        inReview: {
          kevin: decimalToApiString(unpostedInReview[OwnerCode.KEVIN]),
          beatriz: decimalToApiString(unpostedInReview[OwnerCode.BEATRIZ]),
        },
        approvedNotPosted: {
          kevin: decimalToApiString(unpostedApproved[OwnerCode.KEVIN]),
          beatriz: decimalToApiString(unpostedApproved[OwnerCode.BEATRIZ]),
        },
      },
      equalizationGapG: {
        beatrizFavorAmount: centsToApiString(gapCents),
        initialBeatrizFavorAmount: centsToApiString(
          INITIAL_GAP_BEATRIZ_FAVOR_CENTS,
        ),
        closedAmount: centsToApiString(gapClosed),
        progressPercent: progressPercent.toFixed(2),
        monthlyDTarget: dTarget,
      },
      fundingTrails: trailsByOwner,
    },
    bookVsMarketEquity: {
      labels: {
        book: "Patrimonio contable (coste de compra)",
        market: "Valoración estimada de mercado",
      },
      purchasePrice: decimalToApiString(purchasePrice),
      latestMarketValuation:
        marketValuation !== null ? decimalToApiString(marketValuation) : null,
      mortgageInitialPrincipal: decimalToApiString(initialMortgage),
      mortgageRemainingPrincipal: decimalToApiString(remainingMortgage),
      mortgagePrincipalPaidToDate: decimalToApiString(principalPaid),
      bookEquityNet: decimalToApiString(bookEquity),
      marketEquityNet:
        marketEquity !== null ? decimalToApiString(marketEquity) : null,
      recognizedCapitalPosted: {
        kevin: decimalToApiString(posted[OwnerCode.KEVIN]),
        beatriz: decimalToApiString(posted[OwnerCode.BEATRIZ]),
      },
    },
    monthlyCashflow: { months: monthlyCashflow },
    mortgageProgress: {
      cumulativeActual: {
        interest: decimalToApiString(cumulativeInterestActual),
        principal: decimalToApiString(cumulativePrincipalActual),
      },
      cumulativeProjectionToSample: {
        interest: decimalToApiString(cumulativeInterestProjection),
        principal: decimalToApiString(cumulativePrincipalProjection),
      },
      actualsByPeriod: mortgageActualsByPeriod,
      projectionScheduleSample: mortgageProjectionSample,
      remainingPrincipal: decimalToApiString(remainingMortgage),
    },
    expenseSettlement: {
      isolatedFromCapitalGapG: true,
      netBeatrizOwesKevin: centsToApiString(
        settlement.netBeatrizOwesKevinCents,
      ),
      kevinExcessPaid: centsToApiString(settlement.kevinExcessPaidCents),
      beatrizExcessPaid: centsToApiString(settlement.beatrizExcessPaidCents),
      interpretation:
        "Saldo de gastos compartidos (Q-21); independiente del hueco de igualación de capital G.",
    },
  };
}