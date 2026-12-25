import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db";
import { updateMortgageConfig } from "@/services/mortgage.service";

const bodySchema = z.object({
  monthlyPaymentAmount: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .optional()
    .nullable(),
  paymentDay: z.number().int().min(1).max(31).optional().nullable(),
  firstInstallmentDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .nullable(),
});

export async function PATCH(request: Request) {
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

    const updated = await updateMortgageConfig({
      propertyId,
      mortgageLoanId: loan.id,
      actorUserId: actor.id,
      ...parsed.data,
    });

    return NextResponse.json({
      loan: {
        id: updated.id,
        monthlyPaymentAmount: updated.monthlyPaymentAmount?.toFixed(2) ?? null,
        paymentDay: updated.paymentDay,
        firstInstallmentDate:
          updated.firstInstallmentDate?.toISOString().slice(0, 10) ?? null,
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}