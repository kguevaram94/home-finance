import { getDefaultPropertyId } from "@/lib/api/property";
import { handleRouteError } from "@/lib/api/http";
import { requireSession } from "@/lib/auth/current-user";
import { readDocumentForDownload } from "@/services/document.service";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    await requireSession();
    const propertyId = await getDefaultPropertyId();
    const { id } = await context.params;
    const { buffer, mimeType, originalFilename } =
      await readDocumentForDownload(propertyId, id);

    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(originalFilename)}"`,
        "Content-Length": String(buffer.byteLength),
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}