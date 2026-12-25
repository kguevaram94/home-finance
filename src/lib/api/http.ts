import { NextResponse } from "next/server";
import { UnauthorizedError } from "@/lib/auth/current-user";
import { CapitalTransitionError } from "@/domain/capital-lifecycle";
import { BankImportError } from "@/services/bank-import.service";
import { ClassificationError } from "@/services/transaction-classification.service";
import { FundingTrailError } from "@/services/funding-trail.service";
import { MortgageServiceError } from "@/services/mortgage.service";
import { DocumentServiceError } from "@/services/document.service";

export function jsonError(
  status: number,
  message: string,
  details?: unknown,
): NextResponse {
  return NextResponse.json(
    { error: { message, details } },
    { status },
  );
}

export function handleRouteError(error: unknown): NextResponse {
  if (error instanceof UnauthorizedError) {
    return jsonError(401, error.message);
  }
  if (error instanceof CapitalTransitionError) {
    return jsonError(400, error.message, {
      transitionId: error.transitionId,
    });
  }
  if (error instanceof FundingTrailError) {
    return jsonError(400, error.message, { code: error.code });
  }
  if (error instanceof BankImportError) {
    return jsonError(400, error.message, { code: error.code });
  }
  if (error instanceof ClassificationError) {
    return jsonError(400, error.message, { code: error.code });
  }
  if (error instanceof MortgageServiceError) {
    return jsonError(400, error.message, { code: error.code });
  }
  if (error instanceof DocumentServiceError) {
    return jsonError(400, error.message, { code: error.code });
  }
  if (error instanceof Error) {
    return jsonError(500, error.message);
  }
  return jsonError(500, "Error interno");
}