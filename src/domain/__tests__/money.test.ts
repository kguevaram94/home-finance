import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import {
  assertExactSum,
  decimalToCents,
  eur,
  formatEur,
  fromCents,
  MoneyValidationError,
  roundHalfUpToCents,
  sumMoney,
  toDecimal,
} from "../money";

describe("money HALF-UP and cents", () => {
  it("rounds 0.005 away from zero (HALF-UP)", () => {
    expect(decimalToCents(new Decimal("1.005"))).toBe(101n);
    expect(roundHalfUpToCents(new Decimal("-1.005"))).toBe(-101n);
  });

  it("rounds 0.015 and 2.675 per Q-11.P10 examples", () => {
    expect(decimalToCents(new Decimal("0.015"))).toBe(2n);
    expect(decimalToCents(new Decimal("2.675"))).toBe(268n);
  });

  it("rejects negative Money via eur()", () => {
    expect(() => eur("-1.00")).toThrow(MoneyValidationError);
  });

  it("supports zero", () => {
    expect(formatEur(eur("0"))).toBe("0.00 EUR");
  });

  it("roundHalfUpToCents matches decimalToCents for fractional paths", () => {
    expect(roundHalfUpToCents(new Decimal("430.49916"))).toBe(43050n);
    expect(roundHalfUpToCents(new Decimal("430.5"))).toBe(43050n);
  });

  it("assertExactSum enforces part totals", () => {
    const total = eur("10.00");
    assertExactSum([eur("6.00"), eur("4.00")], total);
    expect(() => assertExactSum([eur("6.00"), eur("3.00")], total)).toThrow(
      MoneyValidationError,
    );
  });

  it("sumMoney aggregates cents", () => {
    expect(sumMoney([eur("1.01"), eur("2.02")]).cents).toBe(303n);
  });

  it("toDecimal round-trips whole cents", () => {
    const m = fromCents(829300n);
    expect(toDecimal(m).toFixed(2)).toBe("8293.00");
  });
});