import Decimal from "decimal.js";
import { describe, expect, it } from "vitest";
import {
  calculateEqualizationPeriod,
  projectFrenchMonthlyInstallment,
  projectMonthlyInterest,
} from "../equalization";
import { eur, toCents } from "../money";
import { initialResidualSequence } from "../rounding";

const seq = () => initialResidualSequence("equalization");

describe("EQ-8 equalization", () => {
  it("ordinary month P=800 D=200", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("800.00"),
      gapBeatrizFavorCents: 829300n,
      equalizationSequence: seq(),
    });
    expect(toCents(result.dPosted)).toBe(20000n);
    expect(toCents(result.kevinAllocation)).toBe(50000n);
    expect(toCents(result.beatrizAllocation)).toBe(30000n);
    expect(toCents(result.gapAfter)).toBe(809300n);
  });

  it("limits D when P < D_target", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("150.00"),
      gapBeatrizFavorCents: 500000n,
      equalizationSequence: seq(),
    });
    expect(toCents(result.dPosted)).toBe(15000n);
    expect(toCents(result.kevinAllocation)).toBe(15000n);
    expect(toCents(result.beatrizAllocation)).toBe(0n);
  });

  it("handles G = 0 with even split", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("100.00"),
      gapBeatrizFavorCents: 0n,
      equalizationSequence: seq(),
    });
    expect(toCents(result.dPosted)).toBe(0n);
    expect(toCents(result.kevinAllocation)).toBe(5000n);
    expect(toCents(result.beatrizAllocation)).toBe(5000n);
  });

  it("handles G < 0 without inverting", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("100.00"),
      gapBeatrizFavorCents: -5000n,
      equalizationSequence: seq(),
    });
    expect(toCents(result.dPosted)).toBe(0n);
    expect(toCents(result.kevinAllocation)).toBe(5000n);
    expect(toCents(result.beatrizAllocation)).toBe(5000n);
  });

  it("final month G=93 with P=800", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("800.00"),
      gapBeatrizFavorCents: 9300n,
      targetDifferential: { cents: 9300n },
      equalizationSequence: seq(),
    });
    expect(toCents(result.dPosted)).toBe(9300n);
    expect(toCents(result.kevinAllocation)).toBe(44650n);
    expect(toCents(result.beatrizAllocation)).toBe(35350n);
    expect(toCents(result.gapAfter)).toBe(0n);
  });

  it("never assigns negative Beatriz attribution when P < D", () => {
    const result = calculateEqualizationPeriod({
      principal: eur("50.00"),
      gapBeatrizFavorCents: 9300n,
      equalizationSequence: seq(),
    });
    expect(toCents(result.beatrizAllocation)).toBeGreaterThanOrEqual(0);
    expect(toCents(result.kevinAllocation) + toCents(result.beatrizAllocation)).toBe(
      5000n,
    );
  });

  it("simulates multi-month convergence toward zero gap", () => {
    let gap = 829300n;
    let sequence = seq();
    for (let month = 0; month < 50 && gap > 0n; month += 1) {
      const result = calculateEqualizationPeriod({
        principal: eur("800.00"),
        gapBeatrizFavorCents: gap,
        equalizationSequence: sequence,
      });
      gap = toCents(result.gapAfter);
      sequence = result.equalizationSequence;
      expect(toCents(result.kevinAllocation) + toCents(result.beatrizAllocation)).toBe(
        80000n,
      );
    }
    expect(gap).toBe(0n);
  });
});

describe("Q-09 French amortization projection", () => {
  it("uses annualRate/12 and HALF-UP without hardcoded installment", () => {
    const pmt = projectFrenchMonthlyInstallment({
      principal: new Decimal("252000"),
      annualRate: new Decimal("0.0205"),
      termMonths: 360,
    });
    expect(pmt.toFixed(2)).toMatch(/^\d+\.\d{2}$/);
    expect(pmt.gt(900)).toBe(true);
  });

  it("computes illustrative interest 252000 * 0.0205 / 12", () => {
    const interest = projectMonthlyInterest(
      new Decimal("252000"),
      new Decimal("0.0205"),
    );
    expect(interest.toFixed(2)).toBe("430.50");
  });
});