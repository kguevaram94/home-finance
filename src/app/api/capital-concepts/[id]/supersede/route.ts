import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError } from "@/lib/api/http";
import { supersedeCapitalConcept } from "@/services/capital-concept.service";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  try {
    const actor = await requireSession();
    const { id } = await context.params;
    const result = await supersedeCapitalConcept({
      conceptId: id,
      actorUserId: actor.id,
    });
    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}