import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { listBankTransactions } from "@/services/bank-import.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const rows = await listBankTransactions(propertyId);
    return NextResponse.json({
      transactions: rows.map((t) => ({
        id: t.id,
        bookingDate: t.bookingDate.toISOString().slice(0, 10),
        valueDate: t.valueDate?.toISOString().slice(0, 10) ?? null,
        effectiveDateOverride:
          t.effectiveDateOverride?.toISOString().slice(0, 10) ?? null,
        direction: t.direction,
        amount: t.amount.toFixed(2),
        description: t.description,
        reference: t.reference,
        status: t.status,
        isExternalOwnerPayment: t.isExternalOwnerPayment,
        bankAccount: t.bankAccount,
        splits: t.splits.map((s) => ({
          id: s.id,
          sequence: s.sequence,
          amount: s.amount.toFixed(2),
          treatment: s.treatment,
          fundingMode: s.fundingMode,
          fundingOwnerUserId: s.fundingOwnerUserId,
          incomeCategoryId: s.incomeCategoryId,
          expenseCategoryId: s.expenseCategoryId,
          incomeCategory: s.incomeCategory,
          expenseCategory: s.expenseCategory,
        })),
      })),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}