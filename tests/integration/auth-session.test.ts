import { createHash, randomBytes } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hashPassword } from "@/lib/auth/password";
import { getUserForSessionToken } from "@/lib/auth/session";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

function runSeed(): void {
  execSync("npm run db:seed", { stdio: "pipe", env: process.env });
}

describe.runIf(Boolean(databaseUrl))("auth sessions", () => {
  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    runSeed();
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("creates session lookup and logout clears token", async () => {
    const kevin = await prisma!.user.findFirstOrThrow({
      where: { code: "KEVIN" },
    });
    const passwordHash = await hashPassword("test-kevin-pass");
    await prisma!.user.update({
      where: { id: kevin.id },
      data: { passwordHash },
    });

    const raw = randomBytes(32).toString("base64url");
    const tokenHash = createHash("sha256").update(raw, "utf8").digest("hex");
    const expiresAt = new Date(Date.now() + 86400000);

    await prisma!.session.create({
      data: { userId: kevin.id, tokenHash, expiresAt },
    });

    const user = await getUserForSessionToken(raw);
    expect(user?.code).toBe("KEVIN");

    await prisma!.session.deleteMany({ where: { tokenHash } });
    const gone = await getUserForSessionToken(raw);
    expect(gone).toBeNull();
  });
});