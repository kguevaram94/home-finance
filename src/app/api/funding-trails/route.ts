import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { prisma } from "@/lib/db";
import {
  consumeFundingTrail,
  getAvailableFundingBalance,
  openOrIncrementFundingTrail,
} from "@/services/funding-trail.service";

export async function GET(request: Request) {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const url = new URL(request.url);
    const ownerUserId = url.searchParams.get("ownerUserId");

    const trails = await prisma.fundingTrail.findMany({
      where: {
        propertyId,
        ...(ownerUserId ? { ownerUserId } : {}),
      },
      include: {
        owner: { select: { id: true, code: true, displayName: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const balances: Record<string, string> = {};
    for (const owner of await prisma.user.findMany({
      where: { code: { in: ["KEVIN", "BEATRIZ"] } },
      select: { id: true },
    })) {
      balances[owner.id] = (
        await getAvailableFundingBalance({
          propertyId,
          ownerUserId: owner.id,
        })
      ).toFixed(2);
    }

    return NextResponse.json({
      trails: trails.map((t) => ({
        id: t.id,
        owner: t.owner,
        originalAmount: t.originalAmount.toFixed(2),
        remainingAmount: t.remainingAmount.toFixed(2),
        status: t.status,
        sourceBankTransactionId: t.sourceBankTransactionId,
        createdAt: t.createdAt.toISOString(),
      })),
      availableBalanceByOwnerUserId: balances,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

const postSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("open"),
    ownerUserId: z.string().uuid(),
    amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
    sourceBankTransactionId: z.string().uuid().optional().nullable(),
  }),
  z.object({
    action: z.literal("consume"),
    ownerUserId: z.string().uuid(),
    amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
    fundingTrailId: z.string().uuid().optional().nullable(),
    capitalConceptId: z.string().uuid().optional().nullable(),
    overConsumptionReason: z.string().optional().nullable(),
  }),
]);

export async function POST(request: Request) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const json: unknown = await request.json();
    const parsed = postSchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    if (parsed.data.action === "open") {
      const result = await openOrIncrementFundingTrail({
        propertyId,
        ownerUserId: parsed.data.ownerUserId,
        amount: parsed.data.amount,
        sourceBankTransactionId: parsed.data.sourceBankTransactionId,
        actorUserId: actor.id,
      });
      return NextResponse.json({ trail: result }, { status: 201 });
    }

    const result = await consumeFundingTrail({
      propertyId,
      ownerUserId: parsed.data.ownerUserId,
      amount: parsed.data.amount,
      fundingTrailId: parsed.data.fundingTrailId,
      capitalConceptId: parsed.data.capitalConceptId,
      actorUserId: actor.id,
      overConsumptionReason: parsed.data.overConsumptionReason,
    });

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}