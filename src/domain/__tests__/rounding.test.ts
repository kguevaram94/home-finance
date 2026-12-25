import { describe, expect, it } from "vitest";
import { eur, toCents } from "../money";
import { BEATRIZ, KEVIN } from "../owners";
import {
  initialResidualSequence,
  residualRecipientForTurn,
  splitFiftyFifty,
} from "../rounding";

describe("Q-11 alternating residual sequences", () => {
  it("starts equalization sequence with Kevin", () => {
    expect(residualRecipientForTurn(0)).toBe(KEVIN);
    expect(residualRecipientForTurn(1)).toBe(BEATRIZ);
    expect(residualRecipientForTurn(2)).toBe(KEVIN);
  });

  it("keeps capital_50_50 and expense_50_50 counters independent", () => {
    const cap = initialResidualSequence("capital_50_50");
    const exp = initialResidualSequence("expense_50_50");
    const eq = initialResidualSequence("equalization");

    const capSplit = splitFiftyFifty(eur("10.01"), "capital_50_50", cap);
    const expSplit = splitFiftyFifty(eur("10.01"), "expense_50_50", exp);

    expect(capSplit.residualRecipient).toBe(KEVIN);
    expect(expSplit.residualRecipient).toBe(KEVIN);
    expect(capSplit.nextState.assignedCount).toBe(1);
    expect(expSplit.nextState.assignedCount).toBe(1);
    expect(eq.assignedCount).toBe(0);

    const capSecond = splitFiftyFifty(
      eur("10.01"),
      "capital_50_50",
      capSplit.nextState,
    );
    expect(capSecond.residualRecipient).toBe(BEATRIZ);
  });

  it("exact 50/50 split does not advance counter", () => {
    const seq = initialResidualSequence("capital_50_50");
    const result = splitFiftyFifty(eur("10.00"), "capital_50_50", seq);
    expect(toCents(result.ownerA)).toBe(500n);
    expect(toCents(result.ownerB)).toBe(500n);
    expect(result.residualRecipient).toBeNull();
    expect(result.nextState.assignedCount).toBe(0);
  });
});