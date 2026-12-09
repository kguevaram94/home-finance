# Product Principles

Separation of **approved** requirements from **proposed** decisions.

## Approved requirements

Taken from product vision, financial domain rules, and project constitution.

1. The application is private and serves two co-owners only.
2. Bank balance, household expenses, individual contributions, mortgage principal repayment, property equity, and internal equalization balance must never be treated as interchangeable.
3. Expenses and capital contributions remain separate.
4. Every financial transaction has an explicit classification.
5. Funding attribution to an owner must be recorded explicitly; it must not be inferred from the joint account alone.
6. Initial declared contributions require documentary reconciliation before recognition.
7. Default expense allocation is 50/50 for mortgage interest, shared mortgage expenses, community, IBI, home insurance, utilities, and maintenance.
8. Allocation rules are configurable by category and effective date; historical rules are not retroactively overwritten.
9. Capital equalization objective: Kevin contributes additional eligible capital until recognized capital contributions are equal.
10. Eligible capital includes owner-funded mortgage principal, extraordinary principal repayments, and explicitly approved capital contributions.
11. Mortgage interest, taxes, community fees, utilities, insurance, and ordinary maintenance are not eligible capital.
12. Reconciled transactions are never deleted; corrections are auditable.
13. Transfers must not create artificial income or expenses.
14. Every balance must be reproducible from underlying ledger entries.
15. Monetary calculations use Decimal arithmetic, never JavaScript floating-point.
16. Spec-Driven Development: no undocumented business rules; no invented financial data; approval before implementation.
17. Deploy on UGREEN DXP2800 with Docker Compose; private access via Tailscale; PostgreSQL not public.

## Provisional financial inputs (approved as declared, not yet reconciled)

| Item | Value | Notes |
|------|-------|-------|
| Purchase price | 280000 EUR | Declared |
| Valuation | 315000 EUR | Declared; equity formula TBD |
| Mortgage principal | 252000 EUR | Declared |
| Interest | 2.05% fixed | Declared |
| Term | 30 years / 360 months | Declared |
| Start date | 2026-10-16 | Declared |
| Kevin initial contribution | 23267 EUR | Declared; documentary reconciliation pending |
| Partner initial contribution | 43267 EUR | Declared; documentary reconciliation pending |
| Initial difference | 20000 EUR in favor of Partner | Arithmetic consequence of declared amounts |

## Proposed decisions (not approved for implementation)

1. Use an auditable double-entry ledger (or equivalent immutable balanced journal) as the accounting core — see ADR-0003.
2. EUR with 2 decimal places and banker's or half-up rounding policy — rounding rule must be chosen explicitly.
3. Application-level authentication in addition to Tailscale network isolation — see ADR-0005.
4. Equalization policy mechanisms to support (choose before coding):
   - Additional fixed monthly capital contribution
   - Additional percentage of monthly principal
   - Manual contribution amounts
   - Calculated contribution required to reach a target date
5. Exact property equity formula (valuation vs purchase price; treatment of costs; timing).
6. Partner display name and auth identity mapping.
7. Legal ownership share vs expense share vs capital share (may differ).

## Explicit non-goals (for this initialization phase)

- Implementing domain services or UI flows
- Creating Prisma migrations
- Hardcoding live balances into components
- Committing real bank exports or personal documents
