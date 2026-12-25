import Decimal from "decimal.js";
import { BEATRIZ, KEVIN, type Owner } from "./owners";
import { type Money, roundHalfUpToCents, toCents } from "./money";

/** Independent Q-11.P6 / Q-11.P7 / Q-11.P9 residual sequence kinds. */
export type ResidualSequenceKind =
  | "equalization"
  | "capital_50_50"
  | "expense_50_50";

export type ResidualSequenceState = {
  readonly kind: ResidualSequenceKind;
  /** Count of residuals already assigned in this sequence (0 = next is Kevin's turn). */
  readonly assignedCount: number;
};

const INITIAL_STATE: Record<ResidualSequenceKind, ResidualSequenceState> = {
  equalization: { kind: "equalization", assignedCount: 0 },
  capital_50_50: { kind: "capital_50_50", assignedCount: 0 },
  expense_50_50: { kind: "expense_50_50", assignedCount: 0 },
};

export function initialResidualSequence(
  kind: ResidualSequenceKind,
): ResidualSequenceState {
  return { ...INITIAL_STATE[kind] };
}

/** Q-11.P6 / P9: Kevin first, then alternates; index 0 → Kevin, 1 → Beatriz, … */
export function residualRecipientForTurn(assignedCount: number): Owner {
  return assignedCount % 2 === 0 ? KEVIN : BEATRIZ;
}

export type ResidualAssignment = {
  readonly recipient: Owner;
  readonly nextState: ResidualSequenceState;
};

/**
 * Consumes one alternation turn when a residual cent is assigned.
 * Periods without a residual must not call this.
 */
export function consumeResidualTurn(
  state: ResidualSequenceState,
): ResidualAssignment {
  const recipient = residualRecipientForTurn(state.assignedCount);
  return {
    recipient,
    nextState: { ...state, assignedCount: state.assignedCount + 1 },
  };
}

export type FiftyFiftySplitResult = {
  readonly ownerA: Money;
  readonly ownerB: Money;
  readonly residualRecipient: Owner | null;
  readonly nextState: ResidualSequenceState;
};

/**
 * Q-11.P9: 50/50 split in whole cents with independent capital or expense residual sequence.
 */
export function splitFiftyFifty(
  total: Money,
  kind: "capital_50_50" | "expense_50_50",
  sequenceState: ResidualSequenceState,
): FiftyFiftySplitResult {
  const totalCents = toCents(total);
  const half = totalCents / 2n;
  const remainder = totalCents % 2n;

  if (remainder === 0n) {
    return {
      ownerA: { cents: half },
      ownerB: { cents: half },
      residualRecipient: null,
      nextState: sequenceState,
    };
  }

  const { recipient, nextState } = consumeResidualTurn(sequenceState);
  const kevinCents = recipient === KEVIN ? half + 1n : half;
  const beatrizCents = recipient === BEATRIZ ? half + 1n : half;

  return {
    ownerA: { cents: kevinCents },
    ownerB: { cents: beatrizCents },
    residualRecipient: recipient,
    nextState,
  };
}

export function halfUpRoundDecimalToCents(value: Decimal): bigint {
  return roundHalfUpToCents(value);
}