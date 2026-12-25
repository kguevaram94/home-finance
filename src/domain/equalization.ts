import Decimal from "decimal.js";
import {
  fromCents,
  fromSignedCents,
  toCents,
  type Money,
  type SignedMoney,
  assertNonNegativeCents,
} from "./money";
import { KEVIN, type Owner } from "./owners";
import {
  consumeResidualTurn,
  type ResidualSequenceState,
} from "./rounding";

export const DEFAULT_D_TARGET_CENTS = 20000n;
export const ROUNDING_POLICY_VERSION = "Q-11.P1-P10";

export type EqualizationInput = {
  /** Monthly amortized principal P (whole cents). */
  readonly principal: Money;
  /**
   * Pending equalization balance G in favor of Beatriz (signed cents).
   * Positive when Beatriz is ahead; negative when Kevin is ahead.
   */
  readonly gapBeatrizFavorCents: bigint;
  /** Pending target differential D_target (whole cents, favor Kevin). */
  readonly targetDifferential?: Money;
  readonly equalizationSequence: ResidualSequenceState;
};

export type EqualizationPeriodResult = {
  readonly principal: Money;
  readonly gapBefore: SignedMoney;
  readonly dCalculated: Money;
  readonly dPosted: Money;
  readonly kevinAllocation: Money;
  readonly beatrizAllocation: Money;
  readonly residualRecipient: Owner | null;
  readonly roundingAdjustmentCents: bigint;
  readonly equalizationSequence: ResidualSequenceState;
  readonly gapAfter: SignedMoney;
  readonly roundingPolicyVersion: string;
};

export function calculateEqualizationPeriod(
  input: EqualizationInput,
): EqualizationPeriodResult {
  const pCents = toCents(input.principal);
  const dTargetCents = toCents(
    input.targetDifferential ?? { cents: DEFAULT_D_TARGET_CENTS },
  );
  const gCents = input.gapBeatrizFavorCents;

  const gClamped = gCents > 0n ? gCents : 0n;
  const dTargetEffective =
    dTargetCents < gClamped ? dTargetCents : gClamped;
  const dCalculatedCents =
    dTargetCents < pCents ? dTargetCents : pCents;
  const dAppliedCents =
    dTargetEffective < pCents ? dTargetEffective : pCents;

  const joint = jointCapitalAttributions(
    pCents,
    dAppliedCents,
    input.equalizationSequence,
    gCents,
  );

  const kevinCents = joint.kevinCents;
  const beatrizCents = joint.beatrizCents;
  assertNonNegativeCents(beatrizCents, "Beatriz capital attribution");
  assertNonNegativeCents(kevinCents, "Kevin capital attribution");

  if (kevinCents + beatrizCents !== pCents) {
    throw new Error("P invariant violated: attributions must sum to P");
  }

  const gapReduction = kevinCents - beatrizCents;
  const gapAfter = gCents - gapReduction;

  return {
    principal: input.principal,
    gapBefore: fromSignedCents(gCents),
    dCalculated: fromCents(dCalculatedCents),
    dPosted: fromCents(dAppliedCents),
    kevinAllocation: fromCents(kevinCents),
    beatrizAllocation: fromCents(beatrizCents),
    residualRecipient: joint.residualRecipient,
    roundingAdjustmentCents: joint.roundingAdjustmentCents,
    equalizationSequence: joint.nextSequence,
    gapAfter: fromSignedCents(gapAfter),
    roundingPolicyVersion: ROUNDING_POLICY_VERSION,
  };
}

type JointAttributionResult = {
  readonly kevinCents: bigint;
  readonly beatrizCents: bigint;
  readonly residualRecipient: Owner | null;
  readonly roundingAdjustmentCents: bigint;
  readonly nextSequence: ResidualSequenceState;
};

/**
 * Q-11.P1–P8: joint whole-cent attributions; alternating / tie resolution Q-11.P6–P7.
 */
function jointCapitalAttributions(
  pCents: bigint,
  dCents: bigint,
  sequence: ResidualSequenceState,
  gapCents: bigint,
): JointAttributionResult {
  if (dCents === 0n || gapCents <= 0n) {
    return splitPrincipalEvenlyWithoutResidual(pCents, sequence);
  }

  const sumPlus = pCents + dCents;
  const kevinLow = sumPlus / 2n;
  const kevinHigh = sumPlus % 2n === 0n ? kevinLow : kevinLow + 1n;

  if (kevinLow === kevinHigh) {
    const beatriz = pCents - kevinLow;
    if (beatriz < 0n) {
      throw new Error("Negative Beatriz attribution");
    }
    return {
      kevinCents: kevinLow,
      beatrizCents: beatriz,
      residualRecipient: null,
      roundingAdjustmentCents: 0n,
      nextSequence: sequence,
    };
  }

  const candidates: Array<{ kevin: bigint; beatriz: bigint; diff: bigint }> = [
    {
      kevin: kevinLow,
      beatriz: pCents - kevinLow,
      diff: kevinLow - (pCents - kevinLow),
    },
    {
      kevin: kevinHigh,
      beatriz: pCents - kevinHigh,
      diff: kevinHigh - (pCents - kevinHigh),
    },
  ].filter((c) => c.beatriz >= 0n);

  const valid = candidates.filter((c) => {
    if (c.beatriz < 0n) return false;
    const gapAfter = gapCents - c.diff;
    if (gapCents > 0n && gapAfter < 0n) return false;
    return true;
  });

  if (valid.length === 0) {
    return splitPrincipalEvenlyWithoutResidual(pCents, sequence);
  }

  const targetDiff = dCents;
  const scored = valid.map((c) => ({
    ...c,
    distance: abs(c.diff - targetDiff),
  }));
  scored.sort((a, b) => {
    if (a.distance < b.distance) return -1;
    if (a.distance > b.distance) return 1;
    return 0;
  });

  const bestDistance = scored[0]!.distance;
  const tied = scored.filter((s) => s.distance === bestDistance);

  if (tied.length === 1) {
    const pick = tied[0]!;
    return {
      kevinCents: pick.kevin,
      beatrizCents: pick.beatriz,
      residualRecipient: null,
      roundingAdjustmentCents: pick.diff - targetDiff,
      nextSequence: sequence,
    };
  }

  const { recipient, nextState } = consumeResidualTurn(sequence);
  const pick = tied.find((t) => {
    const extraToKevin = t.kevin - kevinLow;
    return recipient === KEVIN ? extraToKevin === 1n : extraToKevin === 0n;
  }) ?? tied[0]!;

  return {
    kevinCents: pick.kevin,
    beatrizCents: pick.beatriz,
    residualRecipient: recipient,
    roundingAdjustmentCents: pick.diff - targetDiff,
    nextSequence: nextState,
  };
}

function splitPrincipalEvenlyWithoutResidual(
  pCents: bigint,
  sequence: ResidualSequenceState,
): JointAttributionResult {
  const sumPlus = pCents;
  const kevinLow = sumPlus / 2n;
  const kevinHigh = sumPlus % 2n === 0n ? kevinLow : kevinLow + 1n;

  if (kevinLow === kevinHigh) {
    return {
      kevinCents: kevinLow,
      beatrizCents: pCents - kevinLow,
      residualRecipient: null,
      roundingAdjustmentCents: 0n,
      nextSequence: sequence,
    };
  }

  const { recipient, nextState } = consumeResidualTurn(sequence);
  const kevin =
    recipient === KEVIN ? kevinHigh : kevinLow;
  return {
    kevinCents: kevin,
    beatrizCents: pCents - kevin,
    residualRecipient: recipient,
    roundingAdjustmentCents: 0n,
    nextSequence: nextState,
  };
}

function abs(n: bigint): bigint {
  return n < 0n ? -n : n;
}

/** Q-09 candidate: French annuity installment; monthly rate = annualRate/12; HALF-UP to cents. */
export type FrenchInstallmentInput = {
  readonly principal: Decimal;
  readonly annualRate: Decimal;
  readonly termMonths: number;
};

export function projectFrenchMonthlyInstallment(
  input: FrenchInstallmentInput,
): Decimal {
  const { principal, annualRate, termMonths } = input;
  if (termMonths <= 0) {
    throw new Error("termMonths must be positive");
  }
  const r = annualRate.div(12);
  if (r.isZero()) {
    return principal.div(termMonths).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  }
  const onePlusR = r.plus(1);
  const pow = onePlusR.pow(termMonths);
  const payment = principal.times(r).times(pow).div(pow.minus(1));
  return payment.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export function projectMonthlyInterest(
  openingPrincipal: Decimal,
  annualRate: Decimal,
): Decimal {
  const raw = openingPrincipal.times(annualRate).div(12);
  return raw.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export type FrenchScheduleLine = {
  readonly periodIndex: number;
  readonly openingPrincipal: Decimal;
  readonly interestAmount: Decimal;
  readonly principalAmount: Decimal;
  readonly paymentAmount: Decimal;
  readonly closingPrincipal: Decimal;
};

/** Full French amortization schedule (projection only; bank actuals win per Q-28). */
export function projectFrenchAmortizationSchedule(input: {
  readonly initialPrincipal: Decimal;
  readonly annualRate: Decimal;
  readonly termMonths: number;
  readonly monthlyPayment?: Decimal;
}): FrenchScheduleLine[] {
  const { initialPrincipal, annualRate, termMonths } = input;
  const payment =
    input.monthlyPayment ??
    projectFrenchMonthlyInstallment({
      principal: initialPrincipal,
      annualRate,
      termMonths,
    });

  const lines: FrenchScheduleLine[] = [];
  let opening = initialPrincipal;

  for (let period = 1; period <= termMonths; period += 1) {
    const interest = projectMonthlyInterest(opening, annualRate);
    let principal = payment.minus(interest);
    if (period === termMonths) {
      principal = opening;
    }
    if (principal.gt(opening)) {
      principal = opening;
    }
    const closing = opening.minus(principal);
    lines.push({
      periodIndex: period,
      openingPrincipal: opening.toDecimalPlaces(2, Decimal.ROUND_HALF_UP),
      interestAmount: interest,
      principalAmount: principal.toDecimalPlaces(2, Decimal.ROUND_HALF_UP),
      paymentAmount:
        period === termMonths
          ? opening.plus(interest).toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
          : payment,
      closingPrincipal: closing.toDecimalPlaces(2, Decimal.ROUND_HALF_UP),
    });
    opening = closing;
    if (opening.lte(0)) break;
  }

  return lines;
}