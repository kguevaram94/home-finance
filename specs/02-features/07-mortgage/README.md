# Feature: Mortgage

- Status: **draft / blocked**
- Spec: not written yet

## Purpose

Track scheduled mortgage amortization: interest vs principal, outstanding balance, and payment history.

## Known approved inputs

- Principal 252000 EUR
- Interest 2.05% fixed
- Term 30 years / 360 months
- Start date 2026-10-16
- Interest allocated 50/50 by default
- Principal funded by an owner can be eligible capital

## Blockers

- Q-09 payment day, first installment, amortization method confirmation, fees
- Q-07 funding attribution when paid from joint account
- Q-11 rounding

## Next step

Clarify schedule details, then write `spec.md` with pure-function acceptance scenarios.
