/**
 * Q-21: inter-owner shared expense settlement — isolated from capital gap G.
 */

export type ExpenseSettlementPayer = "JOINT" | "KEVIN" | "BEATRIZ";

export type ExpenseSettlementLine = {
  readonly amountCents: bigint;
  readonly kevinShareCents: bigint;
  readonly beatrizShareCents: bigint;
  readonly payer: ExpenseSettlementPayer;
};

export type ExpenseSettlementResult = {
  /**
   * Signed cents: positive when Beatriz owes Kevin for shared expenses;
   * negative when Kevin owes Beatriz.
   */
  readonly netBeatrizOwesKevinCents: bigint;
  readonly kevinExcessPaidCents: bigint;
  readonly beatrizExcessPaidCents: bigint;
};

/**
 * Running settlement from owner-attributed or external payments vs 50/50 (or rule) shares.
 * Joint-pool payments do not move settlement (both already funded via cuenta conjunta).
 */
export function computeExpenseSettlement(
  lines: readonly ExpenseSettlementLine[],
): ExpenseSettlementResult {
  let kevinExcess = 0n;
  let beatrizExcess = 0n;

  for (const line of lines) {
    if (line.kevinShareCents + line.beatrizShareCents !== line.amountCents) {
      throw new Error("Share invariant violated for expense settlement line");
    }
    if (line.payer === "JOINT") {
      continue;
    }
    if (line.payer === "KEVIN") {
      kevinExcess += line.amountCents - line.kevinShareCents;
    } else {
      beatrizExcess += line.amountCents - line.beatrizShareCents;
    }
  }

  const netBeatrizOwesKevinCents = kevinExcess - beatrizExcess;
  return {
    netBeatrizOwesKevinCents,
    kevinExcessPaidCents: kevinExcess,
    beatrizExcessPaidCents: beatrizExcess,
  };
}