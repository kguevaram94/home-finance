# ADR-0003: Auditable balanced ledger/journal

- Status: **proposed**
- Date: 2026-12-21
- Related open questions: Q-06, Q-07, Q-22, Q-24
- Related domain: [specs/01-domain/accounting-journal.md](../../../specs/01-domain/accounting-journal.md)
- Related schema: [specs/03-architecture/database-schema.md](../../../specs/03-architecture/database-schema.md)

## Context

Product rules require every balance to be reproducible, reconciled transactions never deleted, and corrections to be auditable. A mutable “current balance” field alone cannot satisfy this.

Cash, expenses, mortgage interest, mortgage principal, recognized capital, ownership, and equalization are different layers. The journal must keep cash/liability/expense postings independent from capital recognition so bank reconciliation is not blocked by an open funding decision, and so the same euro of capital cannot be counted twice.

## Decision

Use an auditable **double-entry** journal:

1. `LedgerAccount` chart scoped to a Property.
2. Every posted business event creates a `JournalEntry` with balanced `JournalLine` rows (Σ debit = Σ credit).
3. Balances for bank cash, mortgage principal outstanding, expenses, and recognized eligible capital are derived from journal lines (caches optional and rebuildable).
4. Corrections use reversing or adjusting entries; settled lines are never rewritten.
5. Classification and funding attribution live on `TransactionSplit`; journal lines may reference splits for traceability.
6. Transfers post only between asset/transfer-control accounts — never as income or expense.
7. Cash classification posts separately from capital recognition. Capital accounts change only through an explicit recognition or reversal entry.
8. Confirmed initial contributions do not post `EQUITY.CAPITAL.*` until recognition. Approved Q-02.P1: that recognition requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz. Eligibility does not imply accounting recognition. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition entry; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry; each entry keeps traceability to origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Approved Q-02.P5: supporting documents must meet the approved acceptance criteria; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: those rules also apply to later, non-initial capital contributions; later contributions keep their own classification and one recognition entry per later-contribution concept; approval of a later contribution does not automatically generate a recognition entry. Approved Q-02.P7: no transition may generate a journal entry merely because the concept reaches `APPROVED`; `POSTED` requires the corresponding recognition entry; candidate transitions are not approved by that principle. Approved T-00: creation of a new capital concept does not generate a journal entry. Approved T-59: mere passage of time does not generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Remaining Q-02 questions stay open. The currently identified amounts are not yet posted.
9. Property asset / equity valuation postings wait for Q-16 / Q-24. Opening bank cash comes from statements.
10. Expense allocation is persisted as `AllocationApplication`, not as a second cash ledger.
11. Legal ownership is not a journal balance.

### Core account roles

| Role | Purpose |
|------|---------|
| `ASSET.BANK.*` | Cash per BankAccount |
| `LIAB.MORTGAGE.*` | Outstanding principal |
| `EQUITY.CAPITAL.*` | Recognized eligible capital per Owner |
| `EQUITY.CAPITAL_CLEARING` | Contra for capital attribution entries |
| `EXP.*` | Expenses by category, including mortgage interest |
| `INCOME.*` | Explicitly classified inflows |
| `CONTROL.FUNDING.*` | Unapplied owner funding if CR-C is approved |
| `EQUITY.TRANSFERS` / opening clearing | Transfers and openings without false P&L |

Exact posting recipes for “joint account pays principal funded by an owner” remain subject to Q-07 / Q-22 so capital is not double-counted with prior transfers-in.

## Consequences

- Strong auditability and reproducible reports
- More complex write paths than single-table balances
- Import, mortgage, and equalization features all post through the same journal discipline
- Logical tables are specified in `database-schema.md`; Prisma is deferred until approval
- Capital recognition remains blocked until the recognition timing model is chosen

## Alternatives considered

- Single mutable balance fields per account: rejected (not auditable)
- Event sourcing only without chart of accounts: possible but harder for standard financial reports; deferred
- Separate ledgers per module: rejected for MVP; one journal keeps invariants coherent
- Recognizing capital automatically inside the mortgage cash posting: rejected until Q-22; it hides the funding/capital distinction
