import {
  CapitalContributionKind,
  CapitalReviewStatus,
  EvidenceType,
  MortgageInstallmentStatus,
  OwnerCode,
  Prisma,
  ResidualSequenceKind,
} from "@prisma/client";
import Decimal from "decimal.js";
import {
  calculateEqualizationPeriod,
  projectFrenchAmortizationSchedule,
  projectFrenchMonthlyInstallment,
} from "@/domain/equalization";
import { fromCents, toCents } from "@/domain/money";
import {
  splitFiftyFifty,
  type ResidualSequenceKind as DomainResidualKind,
  type ResidualSequenceState,
} from "@/domain/rounding";
import { prisma } from "@/lib/db";
import {
  consumeFundingTrail,
  FundingTrailError,
} from "@/services/funding-trail.service";

export class MortgageServiceError extends Error {
  readonly name = "MortgageServiceError";
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

const INITIAL_GAP_CENTS = 829300n;
const DEFAULT_D_TARGET_CENTS = 20000n;

type Tx = Prisma.TransactionClient;

const RESIDUAL_MAP: Record<ResidualSequenceKind, DomainResidualKind> = {
  EQUALIZATION: "equalization",
  CAPITAL_50_50: "capital_50_50",
  EXPENSE_50_50: "expense_50_50",
};

async function loadResidualState(
  propertyId: string,
  kind: ResidualSequenceKind,
  db: Tx,
): Promise<ResidualSequenceState> {
  const row = await db.residualSequenceState.findUniqueOrThrow({
    where: {
      propertyId_sequenceKind: { propertyId, sequenceKind: kind },
    },
  });
  const domainKind = RESIDUAL_MAP[kind];
  return {
    kind: domainKind,
    assignedCount: row.turnCount,
  };
}

async function persistResidualState(
  propertyId: string,
  kind: ResidualSequenceKind,
  state: ResidualSequenceState,
  db: Tx,
): Promise<void> {
  await db.residualSequenceState.update({
    where: {
      propertyId_sequenceKind: { propertyId, sequenceKind: kind },
    },
    data: {
      turnCount: state.assignedCount,
      nextRecipient: state.assignedCount % 2 === 0 ? OwnerCode.KEVIN : OwnerCode.BEATRIZ,
    },
  });
}

async function computeGapBeatrizFavorCents(
  propertyId: string,
  db: Tx,
): Promise<bigint> {
  const owners = await db.user.findMany({
    where: { code: { in: [OwnerCode.KEVIN, OwnerCode.BEATRIZ] } },
    select: { id: true, code: true },
  });
  const byId = Object.fromEntries(owners.map((o) => [o.code, o.id]));
  const sums = await db.capitalConcept.groupBy({
    by: ["attributedUserId"],
    where: {
      propertyId,
      reviewStatus: CapitalReviewStatus.POSTED,
    },
    _sum: { amount: true },
  });

  let kevin = new Prisma.Decimal(0);
  let beatriz = new Prisma.Decimal(0);
  for (const row of sums) {
    if (row.attributedUserId === byId[OwnerCode.KEVIN]) {
      kevin = row._sum.amount ?? kevin;
    }
    if (row.attributedUserId === byId[OwnerCode.BEATRIZ]) {
      beatriz = row._sum.amount ?? beatriz;
    }
  }

  if (kevin.eq(0) && beatriz.eq(0)) {
    return INITIAL_GAP_CENTS;
  }

  const gap = beatriz.minus(kevin);
  return BigInt(gap.mul(100).round().toFixed(0));
}

function centsToDecimal(cents: bigint): Prisma.Decimal {
  return new Prisma.Decimal(cents.toString()).div(100);
}

async function createMortgagePrincipalDraft(params: {
  tx: Tx;
  propertyId: string;
  attributedUserId: string;
  conceptKey: string;
  label: string;
  amount: Prisma.Decimal;
  paymentDate: Date;
  actorUserId: string;
}): Promise<string> {
  const created = await params.tx.capitalConcept.create({
    data: {
      propertyId: params.propertyId,
      attributedUserId: params.attributedUserId,
      conceptKey: params.conceptKey,
      label: params.label,
      amount: params.amount,
      paymentDate: params.paymentDate,
      isInitialCapital: false,
      contributionKind: CapitalContributionKind.MORTGAGE_PRINCIPAL,
      reviewStatus: CapitalReviewStatus.DRAFT,
      evidenceType: EvidenceType.NONE,
    },
  });
  await params.tx.auditLog.create({
    data: {
      propertyId: params.propertyId,
      actorUserId: params.actorUserId,
      action: "CAPITAL_CONCEPT_T-00",
      entityType: "CapitalConcept",
      entityId: created.id,
      afterJson: { conceptKey: params.conceptKey, mortgagePrincipal: true },
    },
  });
  return created.id;
}

async function resolveActiveDTarget(propertyId: string, db: Tx): Promise<bigint> {
  const policy = await db.equalizationPolicy.findFirst({
    where: {
      propertyId,
      status: "ACTIVE",
      policyType: "MONTHLY_NET_DIFFERENCE",
    },
    orderBy: { effectiveFrom: "desc" },
  });
  if (!policy) return DEFAULT_D_TARGET_CENTS;
  const params = policy.parameters as { monthlyDifference?: string };
  const monthly = params.monthlyDifference ?? "200.00";
  return BigInt(new Prisma.Decimal(monthly).mul(100).toFixed(0));
}

export async function getMortgageOverview(propertyId: string) {
  const loan = await prisma.mortgageLoan.findFirstOrThrow({
    where: { propertyId },
    include: {
      installmentProjections: {
        orderBy: { periodIndex: "asc" },
        take: 360,
      },
      installmentActuals: { orderBy: { periodIndex: "asc" } },
      extraordinaryRepayments: { orderBy: { paymentDate: "desc" } },
    },
  });
  return loan;
}

export async function updateMortgageConfig(params: {
  propertyId: string;
  mortgageLoanId: string;
  monthlyPaymentAmount?: string | null;
  paymentDay?: number | null;
  firstInstallmentDate?: string | null;
  actorUserId: string;
}) {
  const data: Prisma.MortgageLoanUpdateInput = {};
  if (params.monthlyPaymentAmount !== undefined) {
    data.monthlyPaymentAmount =
      params.monthlyPaymentAmount === null
        ? null
        : new Prisma.Decimal(params.monthlyPaymentAmount);
  }
  if (params.paymentDay !== undefined) {
    data.paymentDay = params.paymentDay;
  }
  if (params.firstInstallmentDate !== undefined) {
    data.firstInstallmentDate =
      params.firstInstallmentDate === null
        ? null
        : new Date(params.firstInstallmentDate);
  }

  const updated = await prisma.mortgageLoan.update({
    where: { id: params.mortgageLoanId, propertyId: params.propertyId },
    data,
  });

  await prisma.auditLog.create({
    data: {
      propertyId: params.propertyId,
      actorUserId: params.actorUserId,
      action: "MORTGAGE_CONFIG_UPDATE",
      entityType: "MortgageLoan",
      entityId: updated.id,
      afterJson: {
        monthlyPaymentAmount: updated.monthlyPaymentAmount?.toFixed(2) ?? null,
        paymentDay: updated.paymentDay,
        firstInstallmentDate: updated.firstInstallmentDate?.toISOString().slice(0, 10) ?? null,
      },
    },
  });

  return updated;
}

export async function generateMortgageProjections(params: {
  propertyId: string;
  mortgageLoanId: string;
  actorUserId: string;
}) {
  const loan = await prisma.mortgageLoan.findFirstOrThrow({
    where: { id: params.mortgageLoanId, propertyId: params.propertyId },
  });

  if (!loan.monthlyPaymentAmount) {
    const implied = projectFrenchMonthlyInstallment({
      principal: new Decimal(loan.initialPrincipal.toString()),
      annualRate: new Decimal(loan.annualInterestRate.toString()),
      termMonths: loan.termMonths,
    });
    throw new MortgageServiceError(
      "MISSING_INSTALLMENT",
      `Configure monthlyPaymentAmount en runtime (sugerido por fórmula francesa: ${implied.toFixed(2)} EUR)`,
    );
  }

  const schedule = projectFrenchAmortizationSchedule({
    initialPrincipal: new Decimal(loan.initialPrincipal.toString()),
    annualRate: new Decimal(loan.annualInterestRate.toString()),
    termMonths: loan.termMonths,
    monthlyPayment: new Decimal(loan.monthlyPaymentAmount.toString()),
  });

  const version = loan.scheduleVersion + 1;

  return prisma.$transaction(async (tx) => {
    await tx.mortgageLoan.update({
      where: { id: loan.id },
      data: { scheduleVersion: version },
    });

    for (const line of schedule) {
      await tx.mortgageInstallmentProjection.create({
        data: {
          mortgageLoanId: loan.id,
          scheduleVersion: version,
          periodIndex: line.periodIndex,
          openingPrincipal: new Prisma.Decimal(line.openingPrincipal.toFixed(2)),
          interestAmount: new Prisma.Decimal(line.interestAmount.toFixed(2)),
          principalAmount: new Prisma.Decimal(line.principalAmount.toFixed(2)),
          paymentAmount: new Prisma.Decimal(line.paymentAmount.toFixed(2)),
          closingPrincipal: new Prisma.Decimal(line.closingPrincipal.toFixed(2)),
        },
      });
    }

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "MORTGAGE_PROJECTION_GENERATE",
        entityType: "MortgageLoan",
        entityId: loan.id,
        afterJson: { scheduleVersion: version, periods: schedule.length },
      },
    });

    return { scheduleVersion: version, periods: schedule.length };
  });
}

export async function recordMortgageInstallmentActual(params: {
  propertyId: string;
  mortgageLoanId: string;
  periodIndex: number;
  dueDate?: string | null;
  interestAmount: string;
  principalAmount: string;
  bankTransactionId?: string | null;
  kevinFundingTrailId?: string | null;
  beatrizFundingTrailId?: string | null;
  fundingExceptionReason?: string | null;
  actorUserId: string;
}) {
  const interest = new Prisma.Decimal(params.interestAmount);
  const principal = new Prisma.Decimal(params.principalAmount);
  if (interest.lt(0) || principal.lt(0)) {
    throw new MortgageServiceError("INVALID_AMOUNTS", "Importes no negativos");
  }

  return prisma.$transaction(async (tx) => {
    const owners = await tx.user.findMany({
      where: { code: { in: [OwnerCode.KEVIN, OwnerCode.BEATRIZ] } },
    });
    const kevin = owners.find((o) => o.code === OwnerCode.KEVIN)!;
    const beatriz = owners.find((o) => o.code === OwnerCode.BEATRIZ)!;

    let expenseSeq = await loadResidualState(
      params.propertyId,
      ResidualSequenceKind.EXPENSE_50_50,
      tx,
    );
    const interestSplit = splitFiftyFifty(
      fromCents(BigInt(interest.mul(100).toFixed(0))),
      "expense_50_50",
      expenseSeq,
    );
    expenseSeq = interestSplit.nextState;
    await persistResidualState(
      params.propertyId,
      ResidualSequenceKind.EXPENSE_50_50,
      expenseSeq,
      tx,
    );

    const eqSeq = await loadResidualState(
      params.propertyId,
      ResidualSequenceKind.EQUALIZATION,
      tx,
    );
    const gap = await computeGapBeatrizFavorCents(params.propertyId, tx);
    const dTarget = await resolveActiveDTarget(params.propertyId, tx);

    const eq = calculateEqualizationPeriod({
      principal: fromCents(BigInt(principal.mul(100).toFixed(0))),
      gapBeatrizFavorCents: gap,
      targetDifferential: { cents: dTarget },
      equalizationSequence: eqSeq,
    });
    await persistResidualState(
      params.propertyId,
      ResidualSequenceKind.EQUALIZATION,
      eq.equalizationSequence,
      tx,
    );

    const actual = await tx.mortgageInstallmentActual.upsert({
      where: {
        mortgageLoanId_periodIndex: {
          mortgageLoanId: params.mortgageLoanId,
          periodIndex: params.periodIndex,
        },
      },
      create: {
        mortgageLoanId: params.mortgageLoanId,
        periodIndex: params.periodIndex,
        dueDate: params.dueDate ? new Date(params.dueDate) : null,
        actualAmount: interest.plus(principal),
        bankTransactionId: params.bankTransactionId ?? null,
        status: MortgageInstallmentStatus.PAID,
      },
      update: {
        dueDate: params.dueDate ? new Date(params.dueDate) : null,
        actualAmount: interest.plus(principal),
        bankTransactionId: params.bankTransactionId ?? null,
        status: MortgageInstallmentStatus.PAID,
      },
    });

    const kevinPrincipal = centsToDecimal(toCents(eq.kevinAllocation));
    const beatrizPrincipal = centsToDecimal(toCents(eq.beatrizAllocation));

    const ownerSplits = [
      {
        owner: kevin,
        principal: kevinPrincipal,
        trailId: params.kevinFundingTrailId,
      },
      {
        owner: beatriz,
        principal: beatrizPrincipal,
        trailId: params.beatrizFundingTrailId,
      },
    ];

    const draftConcepts: string[] = [];
    const exceptionReason = params.fundingExceptionReason?.trim() ?? "";

    for (const row of ownerSplits) {
      if (row.principal.lte(0)) continue;

      const paymentDate = params.dueDate
        ? new Date(params.dueDate)
        : new Date();

      const conceptId = await createMortgagePrincipalDraft({
        tx,
        propertyId: params.propertyId,
        attributedUserId: row.owner.id,
        conceptKey: `mortgage-principal-${params.periodIndex}-${row.owner.code.toLowerCase()}`,
        label: `Amortización capital hipoteca período ${params.periodIndex} (${row.owner.displayName})`,
        amount: row.principal,
        paymentDate,
        actorUserId: params.actorUserId,
      });
      draftConcepts.push(conceptId);

      try {
        await consumeFundingTrail({
          propertyId: params.propertyId,
          ownerUserId: row.owner.id,
          amount: row.principal,
          fundingTrailId: row.trailId,
          capitalConceptId: conceptId,
          actorUserId: params.actorUserId,
          overConsumptionReason: exceptionReason || null,
          tx,
        });
      } catch (error) {
        if (error instanceof FundingTrailError && !exceptionReason) {
          throw new MortgageServiceError(
            "FUNDING_TRAIL_REQUIRED",
            `${row.owner.code}: saldo de trail insuficiente`,
          );
        }
        throw error;
      }
    }

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "MORTGAGE_INSTALLMENT_ACTUAL",
        entityType: "MortgageInstallmentActual",
        entityId: actual.id,
        afterJson: {
          interest50_50: {
            kevin: toCents(interestSplit.ownerA).toString(),
            beatriz: toCents(interestSplit.ownerB).toString(),
          },
          eq8: {
            kevin: toCents(eq.kevinAllocation).toString(),
            beatriz: toCents(eq.beatrizAllocation).toString(),
            dPosted: toCents(eq.dPosted).toString(),
          },
          draftCapitalConceptIds: draftConcepts,
        },
      },
    });

    return {
      actual,
      interestSplit: {
        kevin: toDecimalMoney(interestSplit.ownerA),
        beatriz: toDecimalMoney(interestSplit.ownerB),
      },
      principalAttribution: {
        kevin: kevinPrincipal.toFixed(2),
        beatriz: beatrizPrincipal.toFixed(2),
      },
      draftCapitalConceptIds: draftConcepts,
    };
  });
}

function toDecimalMoney(m: { cents: bigint }): string {
  return (Number(m.cents) / 100).toFixed(2);
}

export async function recordExtraordinaryRepayment(params: {
  propertyId: string;
  mortgageLoanId: string;
  amount: string;
  paymentDate: string;
  effect?: "REDUCE_TERM" | "REDUCE_INSTALLMENT";
  ownerUserId: string;
  fundingTrailId?: string | null;
  fundingExceptionReason?: string | null;
  bankTransactionId?: string | null;
  notes?: string | null;
  actorUserId: string;
}) {
  const amount = new Prisma.Decimal(params.amount);
  if (amount.lte(0)) {
    throw new MortgageServiceError("INVALID_AMOUNT", "Importe positivo requerido");
  }

  return prisma.$transaction(async (tx) => {
    const repayment = await tx.extraordinaryRepayment.create({
      data: {
        mortgageLoanId: params.mortgageLoanId,
        amount,
        paymentDate: new Date(params.paymentDate),
        effect: params.effect ?? "REDUCE_TERM",
        bankTransactionId: params.bankTransactionId ?? null,
        notes: params.notes ?? null,
      },
    });

    const conceptId = await createMortgagePrincipalDraft({
      tx,
      propertyId: params.propertyId,
      attributedUserId: params.ownerUserId,
      conceptKey: `extraordinary-${repayment.id.slice(0, 8)}`,
      label: `Amortización extraordinaria ${params.paymentDate}`,
      amount,
      paymentDate: new Date(params.paymentDate),
      actorUserId: params.actorUserId,
    });

    await tx.capitalConcept.update({
      where: { id: conceptId },
      data: {
        contributionKind: CapitalContributionKind.EXTRAORDINARY_PRINCIPAL,
      },
    });

    await consumeFundingTrail({
      propertyId: params.propertyId,
      ownerUserId: params.ownerUserId,
      amount,
      fundingTrailId: params.fundingTrailId,
      capitalConceptId: conceptId,
      actorUserId: params.actorUserId,
      overConsumptionReason: params.fundingExceptionReason ?? null,
      tx,
    });

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "EXTRAORDINARY_REPAYMENT",
        entityType: "ExtraordinaryRepayment",
        entityId: repayment.id,
        afterJson: {
          amount: amount.toFixed(2),
          draftCapitalConceptId: conceptId,
        },
      },
    });

    return { repayment, draftCapitalConceptId: conceptId };
  });
}