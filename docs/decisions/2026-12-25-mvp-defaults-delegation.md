# MVP decision defaults — Kevin delegation (2026-12-25)

**Status:** approved (documentary closure under delegated authority)

On **2026-12-25**, Kevin explicitly authorized closing all remaining Spec-Driven Development (SDD) **business-rule and architecture decision gaps** with sensible, auditable defaults so the project can proceed directly into MVP implementation.

## Scope of this delegation

| In scope | Out of scope (unchanged) |
|----------|---------------------------|
| All open questions listed in [docs/open-questions.md](../open-questions.md) and [specs/01-domain/unresolved-decisions.md](../../specs/01-domain/unresolved-decisions.md) except those noted below | Prior bilateral approvals: `Q-03`, `Q-01`, `EQ-8`, `Q-11.P1`–`P10`, `Q-02.P1`–`P7`, `T-00`, `T-59` |
| Adoption of documented defaults in [specs/00-product/mvp/spec.md](../../specs/00-product/mvp/spec.md) | Bilateral approval of **T-01 through T-58** (same day on `main`; see [capital-concept-transition-graph.md](../../specs/01-domain/capital-concept-transition-graph.md)) — not part of Kevin’s default delegation list |
| Updating ADRs and domain specs to **accepted** where the default resolves a proposed ADR | Inventing real-world unknowns: monthly mortgage installment, real bank opening balances, Beatriz’s email, unseen bank CSV column headers |
| MVP implementation bundle: `spec.md`, `plan.md`, `tasks.md` | Application code, Prisma migrations, and runtime secrets (start after this docs PR merges) |

## Audit convention

Each closed decision in this batch is labeled:

**Approved default (2026-12-25 delegation)** — recorded in [specs/00-product/mvp/spec.md](../../specs/00-product/mvp/spec.md) §3 and mirrored in domain specs and ADRs.

## Runtime vs documented constants

The following remain **runtime configuration or user-provided inputs**, never hardcoded in application code:

- Joint bank opening balance (from statements)
- Mortgage payment day, first installment date, actual monthly installment, fees inside installment
- Owner login emails (`Kevin`, `Beatriz` display names; emails from environment at deploy)
- Bank CSV import profile column mapping (generic Spanish-bank template only)
- Optional property market valuation and `PropertyOwner.legalSharePercent`

Documented reference amounts (e.g. mortgage liability `252000.00 EUR`, optional property asset `280000.00 EUR`, initial capital concept amounts) are **approved business inputs** for seed/catalog and opening recipes, not invented operational data.

## Related artifacts

- MVP product spec: [specs/00-product/mvp/spec.md](../../specs/00-product/mvp/spec.md)
- Implementation plan: [specs/00-product/mvp/plan.md](../../specs/00-product/mvp/plan.md)
- Sequenced PR tasks: [specs/00-product/mvp/tasks.md](../../specs/00-product/mvp/tasks.md)