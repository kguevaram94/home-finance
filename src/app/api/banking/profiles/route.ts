import { NextResponse } from "next/server";
import { z } from "zod";
import { handleRouteError, jsonError } from "@/lib/api/http";
import { getDefaultPropertyId } from "@/lib/api/property";
import { requireSession } from "@/lib/auth/current-user";
import {
  listBankImportProfiles,
  upsertBankImportProfile,
} from "@/services/bank-import.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const profiles = await listBankImportProfiles(propertyId);
    return NextResponse.json({ profiles });
  } catch (error) {
    return handleRouteError(error);
  }
}

const columnMappingSchema = z.object({
  bookingDate: z.string().min(1),
  valueDate: z.string().optional(),
  amount: z.string().min(1),
  description: z.string().optional(),
  reference: z.string().optional(),
});

const postSchema = z.object({
  key: z.string().min(1).max(64),
  name: z.string().min(1),
  delimiter: z.enum([",", ";"]).default(","),
  decimalSeparator: z.enum([",", "."]).default(","),
  dateFormat: z.string().optional(),
  columnMapping: columnMappingSchema,
});

export async function POST(request: Request) {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const json: unknown = await request.json();
    const parsed = postSchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Petición inválida", parsed.error.flatten());
    }

    const profile = await upsertBankImportProfile({
      propertyId,
      ...parsed.data,
    });
    return NextResponse.json({ profile }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}