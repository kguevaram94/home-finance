import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/current-user";
import { handleRouteError } from "@/lib/api/http";

export async function GET() {
  try {
    const user = await requireSession();
    return NextResponse.json({ user });
  } catch (error) {
    return handleRouteError(error);
  }
}