import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db";
import { recordExtraordinaryRepayment } from "@/services/mortgage.service";

const bodySchema = z.object({
  ownerUserId: z.string().uuid(),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  paymentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  effect: z.enum(["REDUCE_TERM", "REDUCE_INSTALLMENT"]).optional(),
  fundingTrailId: z.string().uuid().optional().nullable(),
  fundingExceptionReason: z.string().optional().nullable(),
  bankTransactionId: z.string().uuid().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const loan = await prisma.mortgageLoan.findFirstOrThrow({
      where: { propertyId },
    });
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const result = await recordExtraordinaryRepayment({
      propertyId,
      mortgageLoanId: loan.id,
      actorUserId: actor.id,
      ...parsed.data,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}