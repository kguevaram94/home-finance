/**
 * Bootstrap / dev helper: set a co-owner password (Argon2id).
 *
 * Usage:
 *   npm run auth:set-password -- KEVIN 'your-dev-password'
 *   npm run auth:set-password -- BEATRIZ 'your-dev-password'
 *
 * Do not commit real production passwords.
 */
import { OwnerCode, PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";

const prisma = new PrismaClient();

async function main() {
  const codeArg = process.argv[2]?.toUpperCase();
  const password = process.argv[3];

  if (!codeArg || !password) {
    console.error(
      "Usage: tsx prisma/set-password.ts <KEVIN|BEATRIZ> <password>",
    );
    process.exit(1);
  }

  if (codeArg !== "KEVIN" && codeArg !== "BEATRIZ") {
    console.error("Owner code must be KEVIN or BEATRIZ");
    process.exit(1);
  }

  const code = codeArg as OwnerCode;
  const passwordHash = await hashPassword(password);

  const user = await prisma.user.update({
    where: { code },
    data: { passwordHash },
    select: { email: true, displayName: true, code: true },
  });

  console.log(`Password updated for ${user.displayName} (${user.code})`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });