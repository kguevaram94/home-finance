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
- Approved equalization attributes monthly amortized capital `P` with a 200 EUR net difference; interest stays excluded; installment total unchanged

## Blockers

- Q-09 payment day, first installment, amortization method confirmation, fees, actual monthly installment amount (do not invent)
- Q-07 funding attribution when paid from joint account
- Q-11.P9 residuals in 50/50 splits and Q-11.P10 HALF-UP as the general rounding mode are approved. Q-11 is resolved and closed documentarily. Closing Q-11 does not approve Q-09.

## Next step

Clarify schedule details, then write `spec.md` with pure-function acceptance scenarios.
