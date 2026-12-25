import { CapitalReviewStatus, OwnerCode, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export const INITIAL_GAP_BEATRIZ_FAVOR_CENTS = 829300n;

type Tx = Prisma.TransactionClient;

export async function computeGapBeatrizFavorCents(
  propertyId: string,
  db: Tx | typeof prisma = prisma,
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
    return INITIAL_GAP_BEATRIZ_FAVOR_CENTS;
  }

  const gap = beatriz.minus(kevin);
  return BigInt(gap.mul(100).round().toFixed(0));
}