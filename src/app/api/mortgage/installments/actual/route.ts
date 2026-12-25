import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db";
import { recordMortgageInstallmentActual } from "@/services/mortgage.service";

const bodySchema = z.object({
  periodIndex: z.number().int().positive(),
  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .nullable(),
  interestAmount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  principalAmount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  bankTransactionId: z.string().uuid().optional().nullable(),
  kevinFundingTrailId: z.string().uuid().optional().nullable(),
  beatrizFundingTrailId: z.string().uuid().optional().nullable(),
  fundingExceptionReason: z.string().optional().nullable(),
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

    const result = await recordMortgageInstallmentActual({
      propertyId,
      mortgageLoanId: loan.id,
      actorUserId: actor.id,
      ...parsed.data,
    });

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}