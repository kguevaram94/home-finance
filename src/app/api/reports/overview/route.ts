import { NextResponse } from "next/server";
import { getDefaultPropertyId } from "@/lib/api/property";
import { handleRouteError } from "@/lib/api/http";
import { requireSession } from "@/lib/auth/current-user";
import { buildReportsOverview } from "@/services/reports.service";

export async function GET() {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const overview = await buildReportsOverview(propertyId);
    return NextResponse.json({ data: overview });
  } catch (error) {
    return handleRouteError(error);
  }
}