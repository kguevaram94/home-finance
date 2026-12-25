import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import {
  createDraftCapitalConcept,
  listCapitalConcepts,
} from "@/services/capital-concept.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const concepts = await listCapitalConcepts(propertyId);
    return NextResponse.json({
      concepts: concepts.map((row) => ({
        id: row.id,
        conceptKey: row.conceptKey,
        label: row.label,
        amount: row.amount.toFixed(2),
        version: row.version,
        reviewStatus: row.reviewStatus,
        evidenceType: row.evidenceType,
        documentReference: row.documentReference,
        declarationText: row.declarationText,
        paymentDate: row.paymentDate?.toISOString().slice(0, 10) ?? null,
        attributedUser: row.attributedUser,
        approvals: row.approvals.map((a) => ({
          approver: a.approver,
          approvedAt: a.approvedAt.toISOString(),
        })),
        recognitionJournalEntryId: row.recognitionJournalEntryId,
        supersedesId: row.supersedesId,
        rejectionReason: row.rejectionReason,
      })),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

const createSchema = z.object({
  conceptKey: z.string().min(1).max(120),
  label: z.string().min(1).max(200),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  paymentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  attributedUserId: z.string().uuid(),
  isInitialCapital: z.boolean().optional().default(true),
});

export async function POST(request: Request) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const json: unknown = await request.json();
    const parsed = createSchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Datos inválidos", parsed.error.flatten());
    }

    const concept = await createDraftCapitalConcept({
      propertyId,
      actorUserId: actor.id,
      ...parsed.data,
    });

    return NextResponse.json({ concept }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}