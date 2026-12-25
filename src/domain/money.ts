import Decimal from "decimal.js";

/** Q-11.P10: HALF-UP monetary rounding for accountable EUR amounts. */
export const MONEY_SCALE = 2;
const CENTS_PER_UNIT = 100n;

Decimal.set({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});

export type Money = {
  readonly cents: bigint;
};

export type SignedMoney = {
  readonly cents: bigint;
};

export class MoneyValidationError extends Error {
  readonly name = "MoneyValidationError";
}

export function eur(amount: string | number | Decimal): Money {
  const decimal = amount instanceof Decimal ? amount : new Decimal(amount);
  return { cents: decimalToCents(decimal) };
}

export function signedEur(amount: string | number | Decimal): SignedMoney {
  const decimal = amount instanceof Decimal ? amount : new Decimal(amount);
  return { cents: decimalToCentsAllowNegative(decimal) };
}

export function fromCents(cents: bigint): Money {
  assertNonNegativeCents(cents, "Money");
  return { cents };
}

export function fromSignedCents(cents: bigint): SignedMoney {
  return { cents };
}

export function toCents(money: Money | SignedMoney): bigint {
  return money.cents;
}

export function toDecimal(money: Money | SignedMoney): Decimal {
  return new Decimal(money.cents.toString()).div(CENTS_PER_UNIT.toString());
}

export function decimalToCents(value: Decimal): bigint {
  const rounded = value.toDecimalPlaces(MONEY_SCALE, Decimal.ROUND_HALF_UP);
  assertWholeCent(rounded);
  const cents = BigInt(rounded.times(CENTS_PER_UNIT.toString()).toFixed(0));
  assertNonNegativeCents(cents, "Money");
  return cents;
}

export function decimalToCentsAllowNegative(value: Decimal): bigint {
  const rounded = value.toDecimalPlaces(MONEY_SCALE, Decimal.ROUND_HALF_UP);
  assertWholeCent(rounded);
  return BigInt(rounded.times(CENTS_PER_UNIT.toString()).toFixed(0));
}

export function roundHalfUpToCents(value: Decimal): bigint {
  const rounded = value.toDecimalPlaces(MONEY_SCALE, Decimal.ROUND_HALF_UP);
  assertWholeCent(rounded);
  return BigInt(rounded.times(CENTS_PER_UNIT.toString()).toFixed(0));
}

export function formatEur(money: Money | SignedMoney): string {
  const decimal = toDecimal(money);
  return `${decimal.toFixed(MONEY_SCALE)} EUR`;
}

export function addMoney(a: Money, b: Money): Money {
  return { cents: a.cents + b.cents };
}

export function addSigned(a: SignedMoney, b: SignedMoney): SignedMoney {
  return { cents: a.cents + b.cents };
}

export function subtractMoney(a: Money, b: Money): Money {
  const result = a.cents - b.cents;
  assertNonNegativeCents(result, "Money");
  return { cents: result };
}

export function sumMoney(amounts: readonly Money[]): Money {
  const total = amounts.reduce((acc, m) => acc + m.cents, 0n);
  assertNonNegativeCents(total, "Money");
  return { cents: total };
}

export function assertExactSum(parts: readonly Money[], total: Money): void {
  const computed = parts.reduce((acc, p) => acc + p.cents, 0n);
  if (computed !== total.cents) {
    throw new MoneyValidationError(
      `Sum invariant violated: parts=${computed} total=${total.cents}`,
    );
  }
}

export function assertNonNegativeCents(cents: bigint, label: string): void {
  if (cents < 0n) {
    throw new MoneyValidationError(`${label} amount cannot be negative: ${cents} cents`);
  }
}

export function minMoney(a: Money, b: Money): Money {
  return { cents: a.cents < b.cents ? a.cents : b.cents };
}

function assertWholeCent(value: Decimal): void {
  const scaled = value.times(CENTS_PER_UNIT.toString());
  if (!scaled.isInteger()) {
    throw new MoneyValidationError(
      `Fractional cent not allowed after HALF-UP: ${value.toString()}`,
    );
  }
}