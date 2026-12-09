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

## Open questions

- Q-06 single joint account vs personal accounts
- Q-11 rounding rules

## Next step

Approve ADR-0003 shape, then write `spec.md` for accounts, postings, classifications, and reversals.
