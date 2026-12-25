import { prisma } from "@/lib/db";

const DEFAULT_SLUG = "malaga-home";

export async function getDefaultPropertyId(): Promise<string> {
  const property = await prisma.property.findFirstOrThrow({
    where: { slug: DEFAULT_SLUG },
    select: { id: true },
  });
  return property.id;
}