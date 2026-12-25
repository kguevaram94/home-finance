import { FundingTrailStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export class FundingTrailError extends Error {
  readonly name = "FundingTrailError";
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

type Tx = Prisma.TransactionClient;

export async function openOrIncrementFundingTrail(params: {
  propertyId: string;
  ownerUserId: string;
  amount: Prisma.Decimal | string;
  sourceBankTransactionId?: string | null;
  actorUserId: string;
  tx?: Tx;
}): Promise<{ id: string; remainingAmount: Prisma.Decimal }> {
  const amount = new Prisma.Decimal(params.amount);
  if (amount.lte(0)) {
    throw new FundingTrailError(
      "INVALID_AMOUNT",
      "El importe del trail debe ser positivo",
    );
  }

  const run = async (db: Tx) => {
    if (params.sourceBankTransactionId) {
      const existing = await db.fundingTrail.findFirst({
        where: {
          propertyId: params.propertyId,
          ownerUserId: params.ownerUserId,
          sourceBankTransactionId: params.sourceBankTransactionId,
          status: FundingTrailStatus.OPEN,
        },
      });
      if (existing) {
        const remaining = existing.remainingAmount.plus(amount);
        const original = existing.originalAmount.plus(amount);
        const updated = await db.fundingTrail.update({
          where: { id: existing.id },
          data: {
            remainingAmount: remaining,
            originalAmount: original,
          },
        });
        await db.auditLog.create({
          data: {
            propertyId: params.propertyId,
            actorUserId: params.actorUserId,
            action: "FUNDING_TRAIL_INCREMENT",
            entityType: "FundingTrail",
            entityId: updated.id,
            afterJson: {
              remainingAmount: remaining.toFixed(2),
              increment: amount.toFixed(2),
            },
          },
        });
        return { id: updated.id, remainingAmount: updated.remainingAmount };
      }
    }

    const created = await db.fundingTrail.create({
      data: {
        propertyId: params.propertyId,
        ownerUserId: params.ownerUserId,
        sourceBankTransactionId: params.sourceBankTransactionId ?? null,
        originalAmount: amount,
        remainingAmount: amount,
        status: FundingTrailStatus.OPEN,
      },
    });

    await db.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "FUNDING_TRAIL_OPEN",
        entityType: "FundingTrail",
        entityId: created.id,
        afterJson: {
          amount: amount.toFixed(2),
          ownerUserId: params.ownerUserId,
        },
      },
    });

    return { id: created.id, remainingAmount: created.remainingAmount };
  };

  if (params.tx) {
    return run(params.tx);
  }
  return prisma.$transaction((tx) => run(tx));
}

export async function getAvailableFundingBalance(params: {
  propertyId: string;
  ownerUserId: string;
  tx?: Tx;
}): Promise<Prisma.Decimal> {
  const db = params.tx ?? prisma;
  const trails = await db.fundingTrail.findMany({
    where: {
      propertyId: params.propertyId,
      ownerUserId: params.ownerUserId,
      status: FundingTrailStatus.OPEN,
    },
    select: { remainingAmount: true },
  });
  return trails.reduce(
    (sum, row) => sum.plus(row.remainingAmount),
    new Prisma.Decimal(0),
  );
}

export async function consumeFundingTrail(params: {
  propertyId: string;
  ownerUserId: string;
  amount: Prisma.Decimal | string;
  fundingTrailId?: string | null;
  capitalConceptId?: string | null;
  bankTransactionSplitId?: string | null;
  actorUserId: string;
  overConsumptionReason?: string | null;
  tx?: Tx;
}): Promise<{ allocations: Array<{ fundingTrailId: string; amount: string }> }> {
  const amount = new Prisma.Decimal(params.amount);
  if (amount.lte(0)) {
    throw new FundingTrailError(
      "INVALID_AMOUNT",
      "El consumo debe ser positivo",
    );
  }

  const run = async (db: Tx) => {
    const available = await getAvailableFundingBalance({
      propertyId: params.propertyId,
      ownerUserId: params.ownerUserId,
      tx: db as Tx,
    });

    if (amount.gt(available)) {
      const reason = params.overConsumptionReason?.trim();
      if (!reason) {
        throw new FundingTrailError(
          "OVER_CONSUMPTION",
          "Saldo de trail insuficiente; registre una excepción explícita",
        );
      }
      await db.auditLog.create({
        data: {
          propertyId: params.propertyId,
          actorUserId: params.actorUserId,
          action: "FUNDING_TRAIL_OVER_CONSUMPTION_EXCEPTION",
          entityType: "FundingTrail",
          entityId: params.fundingTrailId ?? params.propertyId,
          reason,
          afterJson: {
            requested: amount.toFixed(2),
            available: available.toFixed(2),
          },
        },
      });
    }

    const trails = params.fundingTrailId
      ? await db.fundingTrail.findMany({
          where: {
            id: params.fundingTrailId,
            propertyId: params.propertyId,
            ownerUserId: params.ownerUserId,
            status: FundingTrailStatus.OPEN,
          },
          orderBy: { createdAt: "asc" },
        })
      : await db.fundingTrail.findMany({
          where: {
            propertyId: params.propertyId,
            ownerUserId: params.ownerUserId,
            status: FundingTrailStatus.OPEN,
          },
          orderBy: { createdAt: "asc" },
        });

    if (params.fundingTrailId && trails.length === 0) {
      throw new FundingTrailError(
        "TRAIL_NOT_FOUND",
        "Trail no encontrado o cerrado",
      );
    }

    let remainingToConsume = amount;
    const allocations: Array<{ fundingTrailId: string; amount: string }> = [];

    for (const trail of trails) {
      if (remainingToConsume.lte(0)) break;
      const take = trail.remainingAmount.lte(remainingToConsume)
        ? trail.remainingAmount
        : remainingToConsume;
      if (take.lte(0)) continue;

      const newRemaining = trail.remainingAmount.minus(take);
      if (newRemaining.lt(0) && !params.overConsumptionReason?.trim()) {
        throw new FundingTrailError(
          "OVER_CONSUMPTION",
          "El saldo del trail no puede ser negativo sin excepción",
        );
      }

      const adjustedRemaining = newRemaining.lt(0)
        ? new Prisma.Decimal(0)
        : newRemaining;

      await db.fundingTrail.update({
        where: { id: trail.id },
        data: {
          remainingAmount: adjustedRemaining,
          status: adjustedRemaining.eq(0)
            ? FundingTrailStatus.CONSUMED
            : FundingTrailStatus.OPEN,
        },
      });

      await db.fundingTrailAllocation.create({
        data: {
          fundingTrailId: trail.id,
          amount: take,
          capitalConceptId: params.capitalConceptId ?? null,
          bankTransactionSplitId: params.bankTransactionSplitId ?? null,
        },
      });

      allocations.push({
        fundingTrailId: trail.id,
        amount: take.toFixed(2),
      });
      remainingToConsume = remainingToConsume.minus(take);
    }

    if (
      remainingToConsume.gt(0) &&
      !params.overConsumptionReason?.trim()
    ) {
      throw new FundingTrailError(
        "OVER_CONSUMPTION",
        "No hay trail suficiente para cubrir el importe",
      );
    }

    await db.auditLog.create({
      data: {
        propertyId: params.propertyId,
        actorUserId: params.actorUserId,
        action: "FUNDING_TRAIL_CONSUME",
        entityType: "FundingTrail",
        entityId: params.fundingTrailId ?? trails[0]?.id ?? params.propertyId,
        afterJson: { allocations, total: amount.toFixed(2) },
        reason: params.overConsumptionReason ?? null,
      },
    });

    return { allocations };
  };

  if (params.tx) {
    return run(params.tx);
  }
  return prisma.$transaction((tx) => run(tx));
}