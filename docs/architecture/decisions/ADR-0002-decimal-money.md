# ADR-0002: Decimal money arithmetic

- Status: **proposed** (constitution already forbids floating-point money)
- Date: 2026-12-09

## Context

Mortgage amortization, expense allocation, and equalization are sensitive to rounding. IEEE-754 floating point is unsafe for currency.

## Decision

1. Represent all monetary amounts with Decimal types end-to-end (domain, persistence, APIs).
2. Persist money with a fixed scale appropriate for EUR (proposed: 2 decimal places) unless a later ADR revises this.
3. Choose one Decimal library/strategy before coding (candidate: Prisma `Decimal` + a domain wrapper). Record the library choice in a follow-up ADR or an amendment here before implementation.
4. Define and test an explicit rounding mode before any amortization or allocation code ships (see open question Q-11).

## Consequences

- Deterministic, independently testable calculations
- Slightly more verbose arithmetic than native numbers
- UI must format Decimals; never silently coerce to `number` for math
