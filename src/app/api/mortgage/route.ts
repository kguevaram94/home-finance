import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { getMortgageOverview } from "@/services/mortgage.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const loan = await getMortgageOverview(propertyId);
    return NextResponse.json({
      loan: {
        id: loan.id,
        initialPrincipal: loan.initialPrincipal.toFixed(2),
        annualInterestRate: loan.annualInterestRate.toString(),
        termMonths: loan.termMonths,
        startDate: loan.startDate.toISOString().slice(0, 10),
        paymentDay: loan.paymentDay,
        firstInstallmentDate:
          loan.firstInstallmentDate?.toISOString().slice(0, 10) ?? null,
        monthlyPaymentAmount: loan.monthlyPaymentAmount?.toFixed(2) ?? null,
        scheduleVersion: loan.scheduleVersion,
        status: loan.status,
        projections: loan.installmentProjections.map((p) => ({
          periodIndex: p.periodIndex,
          scheduleVersion: p.scheduleVersion,
          interestAmount: p.interestAmount.toFixed(2),
          principalAmount: p.principalAmount.toFixed(2),
          paymentAmount: p.paymentAmount.toFixed(2),
          closingPrincipal: p.closingPrincipal.toFixed(2),
        })),
        actuals: loan.installmentActuals.map((a) => ({
          id: a.id,
          periodIndex: a.periodIndex,
          dueDate: a.dueDate?.toISOString().slice(0, 10) ?? null,
          actualAmount: a.actualAmount?.toFixed(2) ?? null,
          status: a.status,
          bankTransactionId: a.bankTransactionId,
        })),
        extraordinaryRepayments: loan.extraordinaryRepayments.map((r) => ({
          id: r.id,
          amount: r.amount.toFixed(2),
          paymentDate: r.paymentDate.toISOString().slice(0, 10),
          effect: r.effect,
        })),
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}