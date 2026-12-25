import { EvidenceType } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { updateCapitalConceptDraft } from "@/services/capital-concept.service";

const patchSchema = z.object({
  paymentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  label: z.string().min(1).optional(),
  evidence: z
    .object({
      evidenceType: z.nativeEnum(EvidenceType),
      documentReference: z.string().nullable().optional(),
      declarationText: z.string().nullable().optional(),
    })
    .optional(),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const actor = await requireSession();
    const { id } = await context.params;
    const json: unknown = await request.json();
    const parsed = patchSchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Datos inválidos", parsed.error.flatten());
    }

    const concept = await updateCapitalConceptDraft({
      conceptId: id,
      actorUserId: actor.id,
      paymentDate: parsed.data.paymentDate,
      label: parsed.data.label,
      evidence: parsed.data.evidence,
    });

    return NextResponse.json({ concept });
  } catch (error) {
    return handleRouteError(error);
  }
}