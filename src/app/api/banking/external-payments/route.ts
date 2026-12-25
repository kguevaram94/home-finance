import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { recordExternalOwnerPayment } from "@/services/transaction-classification.service";

const bodySchema = z.object({
  bankAccountId: z.string().uuid(),
  ownerUserId: z.string().uuid(),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  description: z.string().min(1),
  expenseCategoryId: z.string().uuid().optional().nullable(),
  capitalEligible: z.boolean().optional(),
  reference: z.string().optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const txn = await recordExternalOwnerPayment({
      propertyId,
      actorUserId: actor.id,
      ...parsed.data,
    });

    return NextResponse.json({ transaction: txn }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}