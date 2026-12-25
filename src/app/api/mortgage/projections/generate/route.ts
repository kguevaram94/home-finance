import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db";
import { generateMortgageProjections } from "@/services/mortgage.service";

export async function POST() {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const loan = await prisma.mortgageLoan.findFirstOrThrow({
      where: { propertyId },
    });

    const result = await generateMortgageProjections({
      propertyId,
      mortgageLoanId: loan.id,
      actorUserId: actor.id,
    });

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}