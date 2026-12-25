import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { classifyBankTransaction } from "@/services/transaction-classification.service";

const splitSchema = z.object({
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  fundingMode: z.enum(["UNATTRIBUTED", "JOINT_POOL", "OWNER"]),
  ownerUserId: z.string().uuid().optional().nullable(),
  treatment: z
    .enum([
      "EXPENSE",
      "MORTGAGE_INTEREST",
      "MORTGAGE_PRINCIPAL",
      "OWNER_TRANSFER_IN",
      "INCOME",
      "EXTERNAL_OWNER_PAYMENT",
      "TRANSFER",
      "OTHER",
    ])
    .optional(),
  incomeCategoryId: z.string().uuid().optional().nullable(),
  expenseCategoryId: z.string().uuid().optional().nullable(),
  notes: z.string().optional().nullable(),
});

const bodySchema = z.object({
  splits: z.array(splitSchema).min(1),
  effectiveDateOverride: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .nullable(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const { id } = await context.params;
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const txn = await classifyBankTransaction({
      propertyId,
      bankTransactionId: id,
      actorUserId: actor.id,
      splits: parsed.data.splits,
      effectiveDateOverride: parsed.data.effectiveDateOverride,
    });

    return NextResponse.json({ transaction: txn });
  } catch (error) {
    return handleRouteError(error);
  }
}