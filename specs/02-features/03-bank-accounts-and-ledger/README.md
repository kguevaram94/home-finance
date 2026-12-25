# Feature: Bank Accounts and Ledger

- Status: **draft**
- Spec: not written yet

## Purpose

Provide the joint account model and the auditable journal from which every balance is reproduced.

## Known approved constraints

- Joint bank account movements are tracked
- Transfers must not create artificial income/expense
- Reconciled transactions are never deleted; corrections are auditable
- Every transaction has explicit classification
- Funding attribution is explicit
- Decimal money only

## Dependencies

- ADR-0002 Decimal money
- ADR-0003 Ledger/journal (proposed)
- ADR-0006 Funding attribution (proposed)
- Domain: [accounting-journal](../../01-domain/accounting-journal.md), [capital-attribution](../../01-domain/capital-attribution.md), [financial-layers](../../01-domain/financial-layers.md)
- ADR-0009 layers; ADR-0010 capital recognition timing
- Logical schema: [database-schema.md](../../03-architecture/database-schema.md)

## Open questions

- Q-06 single joint account vs personal accounts
- Q-07 / CA-1 / CA-2 funding model details
- Q-11 is resolved and closed documentarily: HALF-UP is the approved general rounding mode, with the approved Q-11.P1–P9 exceptions. Other ledger blockers remain open.

## Next step

Approve ADR-0003/0006 and domain funding rules, then write `spec.md` for accounts, postings, classifications, and reversals.
