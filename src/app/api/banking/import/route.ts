import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db";
import { commitBankImport } from "@/services/bank-import.service";

const bodySchema = z.object({
  bankAccountId: z.string().uuid(),
  profileId: z.string().uuid(),
  csvText: z.string().min(1),
  mode: z.enum(["preview", "commit"]).default("preview"),
  overrideDuplicate: z.boolean().optional(),
  overrideReason: z.string().optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const actor = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const account = await prisma.account.findFirst({
      where: {
        id: parsed.data.bankAccountId,
        propertyId,
        scope: "BANK",
      },
    });
    if (!account) {
      return jsonError(404, "Cuenta bancaria no encontrada");
    }

    const result = await commitBankImport({
      propertyId,
      bankAccountId: parsed.data.bankAccountId,
      profileId: parsed.data.profileId,
      csvText: parsed.data.csvText,
      actorUserId: actor.id,
      mode: parsed.data.mode,
      overrideDuplicate: parsed.data.overrideDuplicate,
      overrideReason: parsed.data.overrideReason ?? undefined,
    });

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}