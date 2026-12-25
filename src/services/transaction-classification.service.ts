import {
  BankTransactionStatus,
  FundingMode,
  Prisma,
  SplitTreatment,
} from "@prisma/client";
import { prisma } from "@/lib/db";
import { openOrIncrementFundingTrail } from "@/services/funding-trail.service";

export class ClassificationError extends Error {
  readonly name = "ClassificationError";
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

type Tx = Prisma.TransactionClient;

export type ClassifySplitInput = {
  amount: string;
  fundingMode: "UNATTRIBUTED" | "JOINT_POOL" | "OWNER";
  ownerUserId?: string | null;
  treatment?: SplitTreatment;
  incomeCategoryId?: string | null;
  expenseCategoryId?: string | null;
  notes?: string | null;
};

function assertSplitsSum(
  transactionAmount: Prisma.Decimal,
  splits: ClassifySplitInput[],
): void {
  const total = splits.reduce(
    (sum, s) => sum.plus(new Prisma.Decimal(s.amount)),
    new Prisma.Decimal(0),
  );
  if (!total.eq(transactionAmount)) {
    throw new ClassificationError(
      "SPLIT_SUM_MISMATCH",
      `Los splits deben sumar ${transactionAmount.toFixed(2)} (suman ${total.toFixed(2)})`,
    );
  }
}

async function resolveDefaultIncomeCategory(
  propertyId: string,
  db: Tx,
): Promise<string> {
  const row = await db.incomeCategory.findFirstOrThrow({
    where: { propertyId, key: "unclassified_inflow" },
    select: { id: true },
  });
  return row.id;
}

export async function classifyBankTransaction(params: {
  propertyId: string;
  bankTransactionId: string;
  actorUserId: string;
  splits: ClassifySplitInput[];
  effectiveDateOverride?: string | null;
}) {
  return prisma.$transaction(async (tx) => {
    const txn = await tx.bankTransaction.findFirstOrThrow({
      where: { id: params.bankTransactionId, propertyId: params.propertyId },
      include: { splits: true },
    });

    assertSplitsSum(txn.amount, params.splits);

    if (params.effectiveDateOverride) {
      await tx.bankTransaction.update({
        where: { id: txn.id },
        data: {
          effectiveDateOverride: new Date(params.effectiveDateOverride),
        },
      });
      await tx.auditLog.create({
        data: {
          propertyId: params.propertyId,
          actorUserId: params.actorUserId,
          action: "BANK_TXN_EFFECTIVE_DATE_OVERRIDE",
          entityType: "BankTransaction",
          entityId: txn.id,
          afterJson: { effectiveDateOverride: params.effectiveDateOverride },
        },
      });
    }

    await tx.bankTransactionSplit.deleteMany({
      where: { bankTransactionId: txn.id },
    });

    const defaultIncomeId =
      txn.direction === "CREDIT"
        ? await resolveDefaultIncomeCategory(params.propertyId, tx)
        : null;

    let seq = 0;
    for (const split of params.splits) {
      const fundingMode = split.fundingMode as FundingMode;
      if (fundingMode === "OWNER" && !split.ownerUserId) {
        throw new ClassificationError(
          "OWNER_REQUIRED",
          "OWNER requiere ownerUserId",
        );
      }

      const incomeCategoryId =
        split.incomeCategoryId ??
        (txn.direction === "CREDIT" && split.treatment !== "OWNER_TRANSFER_IN"
          ? defaultIncomeId
          : null);

      const treatment =
        split.treatment ??
        (txn.direction === "CREDIT"
          ? split.fundingMode === "OWNER"
            ? SplitTreatment.OWNER_TRANSFER_IN
            : SplitTreatment.INCOME
          : SplitTreatment.EXPENSE);

      const created = await tx.bankTransactionSplit.create({
        data: {
          bankTransactionId: txn.id,
          sequence: seq,
          amount: new Prisma.Decimal(split.amount),
          treatment,
          fundingMode,
          fundingOwnerUserId: split.ownerUserId ?? null,
          incomeCategoryId,
          expenseCategoryId: split.expenseCategoryId ?? null,
          notes: split.notes ?? null,
        },
      });

      if (
        treatment === SplitTreatment.OWNER_TRANSFER_IN &&
        split.ownerUserId
      ) {
        await openOrIncrementFundingTrail({
          propertyId: params.propertyId,
          ownerUserId: split.ownerUserId,
          amount: split.amount,
          sourceBankTransactionId: txn.id,
          actorUserId: params.actorUserId,
          tx,
        });
      }

      seq += 1;
      void created;
    }

    await tx.bankTransaction.update({
      where: { id: txn.id },
      data: { status: BankTransactionStatus.CLASSIFIED },
    });

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "BANK_TXN_CLASSIFY",
        entityType: "BankTransaction",
        entityId: txn.id,
        afterJson: { splits: params.splits },
      },
    });

    return tx.bankTransaction.findUniqueOrThrow({
      where: { id: txn.id },
      include: {
        splits: { orderBy: { sequence: "asc" } },
      },
    });
  });
}

export async function recordExternalOwnerPayment(params: {
  propertyId: string;
  bankAccountId: string;
  ownerUserId: string;
  amount: string;
  bookingDate: string;
  description: string;
  expenseCategoryId?: string | null;
  capitalEligible?: boolean;
  actorUserId: string;
  reference?: string | null;
}) {
  const amount = new Prisma.Decimal(params.amount);
  if (amount.lte(0)) {
    throw new ClassificationError("INVALID_AMOUNT", "El importe debe ser positivo");
  }

  return prisma.$transaction(async (tx) => {
    const txn = await tx.bankTransaction.create({
      data: {
        propertyId: params.propertyId,
        bankAccountId: params.bankAccountId,
        bookingDate: new Date(params.bookingDate),
        direction: "DEBIT",
        amount,
        description: params.description,
        reference: params.reference ?? null,
        status: BankTransactionStatus.CLASSIFIED,
        isExternalOwnerPayment: true,
      },
    });

    await tx.bankTransactionSplit.create({
      data: {
        bankTransactionId: txn.id,
        sequence: 0,
        amount,
        treatment: SplitTreatment.EXTERNAL_OWNER_PAYMENT,
        fundingMode: FundingMode.EXTERNAL,
        fundingOwnerUserId: params.ownerUserId,
        expenseCategoryId: params.expenseCategoryId ?? null,
        notes: params.capitalEligible
          ? "Pago externo (posible capital; revisar Q-02)"
          : "Pago externo fuera de cuenta conjunta",
      },
    });

    await tx.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "EXTERNAL_OWNER_PAYMENT",
        entityType: "BankTransaction",
        entityId: txn.id,
        afterJson: {
          ownerUserId: params.ownerUserId,
          amount: amount.toFixed(2),
        },
      },
    });

    return txn;
  });
}