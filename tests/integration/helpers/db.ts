import { execSync } from "node:child_process";

/** Fresh migrated database + one seed run (for isolated integration suites). */
export function resetIntegrationDatabase(): void {
  execSync("npx prisma migrate reset --force", {
    stdio: "pipe",
    env: process.env,
  });
}