# ADR-0003: Auditable balanced ledger/journal

- Status: **proposed**
- Date: 2026-12-09

## Context

Product rules require every balance to be reproducible, reconciled transactions never deleted, and corrections to be auditable. A mutable “current balance” field alone cannot satisfy this.

## Decision

Use an auditable double-entry ledger **or** an equivalent immutable balanced journal model:

- Every posted business event creates balanced journal lines
- Balances are derived (or verified) from journal entries
- Corrections use reversing/adjusting entries, not destructive updates of settled history
- Classification and funding attribution are first-class fields on postings or linked allocation records

Exact table design is deferred until the bank-accounts-and-ledger feature specification is approved.

## Consequences

- Strong auditability and reproducible reports
- More complex write paths than single-table balances
- Import, mortgage, and equalization features all post through the same journal discipline
