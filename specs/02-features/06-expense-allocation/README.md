# Feature: Expense Allocation

- Status: **draft**
- Spec: not written yet

## Purpose

Allocate household and mortgage-related expenses between owners using dated configurable rules.

## Known approved defaults (50/50)

- Mortgage interest
- Shared mortgage expenses
- Community
- IBI
- Home insurance
- Utilities
- Maintenance

## Known approved constraints

- Rules configurable by category and effective date
- Historical rules never retroactively overwritten
- Expenses remain separate from capital contributions

## Open questions

- Q-10 shared mortgage expense subcategory list
- Q-11.P9 residuals in 50/50 expense splits are approved: independent alternating sequence starting with Kevin; the counter advances only when a real residual exists; exact splits without a residual do not consume or modify the turn; this sequence is independent of the 50/50 capital sequence and of the Q-11.P6 / Q-11.P7 equalization sequence.
- Q-11.P10 HALF-UP is approved as the general rounding mode. Q-11.P9 prevails over HALF-UP for assigning 50/50 residuals. Q-11 is resolved and closed documentarily.
- Q-12 rule scope

## Next step

Write `spec.md` for rule versioning and allocation posting. Q-11.P9 and Q-11.P10 do not by themselves authorize implementation while other open questions remain.
