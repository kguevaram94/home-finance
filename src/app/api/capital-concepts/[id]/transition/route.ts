import { EvidenceType } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { executeCapitalTransition } from "@/services/capital-concept.service";

const bodySchema = z.object({
  transitionId: z.string().regex(/^T-\d{2}$/),
  reason: z.string().optional(),
  evidence: z
    .object({
      evidenceType: z.nativeEnum(EvidenceType),
      documentReference: z.string().nullable().optional(),
      declarationText: z.string().nullable().optional(),
    })
    .optional(),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    const actor = await requireSession();
    const { id } = await context.params;
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const concept = await executeCapitalTransition({
      conceptId: id,
      transitionId: parsed.data.transitionId,
      actorUserId: actor.id,
      actorCode: actor.code,
      reason: parsed.data.reason,
      evidence: parsed.data.evidence,
    });

    return NextResponse.json({ concept });
  } catch (error) {
    return handleRouteError(error);
  }
}