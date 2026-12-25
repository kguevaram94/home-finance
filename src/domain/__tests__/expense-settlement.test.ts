import { describe, expect, it } from "vitest";
import { computeExpenseSettlement } from "../expense-settlement";

describe("computeExpenseSettlement (Q-21)", () => {
  it("ignores joint-pool payments", () => {
    const r = computeExpenseSettlement([
      {
        amountCents: 10000n,
        kevinShareCents: 5000n,
        beatrizShareCents: 5000n,
        payer: "JOINT",
      },
    ]);
    expect(r.netBeatrizOwesKevinCents).toBe(0n);
  });

  it("credits owner who paid more than share", () => {
    const r = computeExpenseSettlement([
      {
        amountCents: 10000n,
        kevinShareCents: 5000n,
        beatrizShareCents: 5000n,
        payer: "KEVIN",
      },
    ]);
    expect(r.netBeatrizOwesKevinCents).toBe(5000n);
  });

  it("does not interact with capital gap semantics", () => {
    const r = computeExpenseSettlement([
      {
        amountCents: 20000n,
        kevinShareCents: 10000n,
        beatrizShareCents: 10000n,
        payer: "BEATRIZ",
      },
    ]);
    expect(r.netBeatrizOwesKevinCents).toBe(-10000n);
  });
});