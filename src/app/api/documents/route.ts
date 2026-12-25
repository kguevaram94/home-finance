import { NextResponse } from "next/server";
import { z } from "zod";
import { getDefaultPropertyId } from "@/lib/api/property";
import { handleRouteError } from "@/lib/api/http";
import { requireSession } from "@/lib/auth/current-user";
import {
  listDocuments,
  storeDocument,
} from "@/services/document.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const documents = await listDocuments(propertyId);
    return NextResponse.json({ data: documents });
  } catch (error) {
    return handleRouteError(error);
  }
}

const linkSchema = z.object({
  entityType: z.enum(["CapitalConcept", "BankTransaction"]),
  entityId: z.string().uuid(),
});

export async function POST(request: Request) {
  try {
    const user = await requireSession();
    const propertyId = await getDefaultPropertyId();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof Blob)) {
      return NextResponse.json(
        { error: { message: "Campo file requerido" } },
        { status: 400 },
      );
    }
    const originalFilename =
      (form.get("filename") as string | null) ??
      (file instanceof File ? file.name : "documento");
    const mimeType =
      (form.get("mimeType") as string | null) ??
      (file instanceof File ? file.type : "application/octet-stream");

    let link: { entityType: string; entityId: string } | null = null;
    const entityType = form.get("entityType");
    const entityId = form.get("entityId");
    if (entityType && entityId) {
      link = linkSchema.parse({ entityType, entityId });
    }

    const result = await storeDocument({
      propertyId,
      uploadedByUserId: user.id,
      file,
      originalFilename,
      mimeType,
      link,
    });

    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}