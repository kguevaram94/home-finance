import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

describe("auth password (Argon2id)", () => {
  it("hashes and verifies a password", async () => {
    const hash = await hashPassword("dev-test-secret");
    expect(hash).toMatch(/^\$argon2id\$/);
    await expect(verifyPassword("dev-test-secret", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong", hash)).resolves.toBe(false);
  });
});