# Open Questions

Missing or ambiguous requirements that block or constrain implementation. Do not invent answers in code.

## Blockers for capital and equalization

| ID | Question | Why it matters |
|----|----------|----------------|
| Q-01 | Which equalization contribution mechanism is approved for MVP (fixed monthly, % of principal, manual, target-date calculated, or a combination)? | Financial domain rule forbids assuming 100% or 50% without approval. |
| Q-02 | What documentary evidence is required to convert a declared initial contribution into a recognized capital contribution? | Initial amounts are provisional. |
| Q-03 | Which line items inside the declared initial contributions are eligible capital vs fees/taxes/expenses? | Prevents misclassification of notary, taxes, furniture, etc. |
| Q-04 | Does equalization target equality of recognized capital only, or also reflect legal ownership percentage? | Legal ownership share is unspecified. |

## Banking and imports

| ID | Question | Why it matters |
|----|----------|----------------|
| Q-05 | Which bank(s) and CSV/export formats must be supported first? | Import parser design and duplicate detection keys. |
| Q-06 | Is there exactly one joint account in MVP, or also personal accounts? | Ledger and transfer model. |
| Q-07 | How is the funding owner recorded when the joint account pays a mortgage installment? | Attribution must be explicit. |
| Q-08 | What is the duplicate-detection key for imports (date+amount+reference, bank id, hash)? | Prevents double posting. |

## Mortgage and expenses

| ID | Question | Why it matters |
|----|----------|----------------|
| Q-09 | Mortgage payment schedule details: payment day, first installment date, French amortization confirmation, fees? | Amortization engine inputs incomplete beyond rate/term/principal. |
| Q-10 | Exact list of “shared mortgage expenses” beyond interest? | Allocation categories. |
| Q-11 | Rounding rule for interest/principal splits and allocations (half-up, banker's, always to owner A/B residual)? | Deterministic financial tests. |
| Q-12 | Can allocation rules differ by owner pair over time only, or also by property/account? | Rule engine scope (single property assumed). |

## Identity, auth, and access

| ID | Question | Why it matters |
|----|----------|----------------|
| Q-13 | Partner’s display name and login identity. | User model and reports. |
| Q-14 | Is Tailscale sufficient, or is app-level auth required (passkeys, OIDC, local users)? | ADR-0005. |
| Q-15 | Are both owners equal admins, or is there an approval workflow for classifications/equalization? | Authorization model. |

## Equity, documents, operations

| ID | Question | Why it matters |
|----|----------|----------------|
| Q-16 | Property equity formula: purchase price, valuation, which costs included, as-of date semantics? | Reporting integrity. |
| Q-17 | Document storage constraints on the NAS (path, max size, allowed MIME types, backup)? | Infrastructure design. |
| Q-18 | Backup/restore RPO/RTO expectations for PostgreSQL and documents? | Deployment ADR follow-up. |
| Q-19 | Required MVP reports (list and acceptance criteria)? | Reports feature scope. |
| Q-20 | Multi-currency needed ever, or EUR-only permanently? | Money type design. |

## Recommended clarification order

1. Q-01, Q-02, Q-03 (equalization and initial capital)
2. Q-11 (rounding)
3. Q-05, Q-06, Q-07 (banking model)
4. Q-09 (mortgage schedule)
5. Q-14, Q-15 (auth)
6. Remaining items before their feature implementation
