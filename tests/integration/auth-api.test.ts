import { describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: () => undefined,
    set: vi.fn(),
  })),
}));

describe("auth API gates", () => {
  it("returns 401 on /api/auth/me without session cookie", async () => {
    const { GET: meGet } = await import("@/app/api/auth/me/route");
    const res = await meGet();
    expect(res.status).toBe(401);
  });

  it("returns 401 on private capital list without session", async () => {
    const { GET } = await import("@/app/api/capital-concepts/route");
    const res = await GET();
    expect(res.status).toBe(401);
  });
});