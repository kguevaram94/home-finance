# Financial Domain Model

Status: **proposed** — awaiting approval before Prisma schema or application code.

Revision: 2026-12-21. This revision records owner-approved initial eligible capital, the 8293.00 EUR starting difference, the 200.00 EUR monthly net capital-difference policy, EQ-8, Q-11.P1 accounting priorities, Q-11.P2 joint determination of capital attributions, Q-11.P3 Decimal calculations with whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 last-cent inversion rule, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, Q-11.P10 HALF-UP as the general rounding mode, Q-02.P1 documentary evidence and approval of initial capital, Q-02.P2 catalog of review statuses, Q-02.P3 procedure when approval is withheld or refused, Q-02.P4 granularity of recognition journal entries, Q-02.P5 acceptance criteria for supporting documents, Q-02.P6 application of those rules to later, non-initial capital contributions, Q-02.P7 principles of the transition graph, T-00 creation of a capital concept, and T-59 permanence in `PENDING_APPROVAL`. Q-11 is resolved and closed documentarily. Q-02 remains open. Remaining Q-02 posting, T-01 through T-58 (approved 2026-12-25), and funding remain pending. Closing Q-11 does not resolve those external blockers. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. T-00 does not assign `DRAFT` to those already identified initial concepts. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. Approval of a later contribution does not by itself generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Q-02.P6 expands the application of Q-02.P1 through Q-02.P5 to later contributions and does not modify those earlier decisions.

This folder defines the complete financial domain for Home Finance. It is the authoritative source for entity responsibilities, relationships, lifecycles, and calculation rules. Feature specs under `specs/02-features/` must not invent rules that contradict these documents.

## Documents

| Document | Covers |
|----------|--------|
| [financial-layers.md](financial-layers.md) | Seven distinct layers: bank, expenses, principal, interest, capital, ownership, equalization |
| [entities-and-relationships.md](entities-and-relationships.md) | Responsibilities and relationships for all required entities |
| [transaction-lifecycle.md](transaction-lifecycle.md) | Transaction states, classification, posting, reconciliation |
| [money-precision.md](money-precision.md) | Currency, Decimal precision, approved Q-11.P3 whole-cent official accounting, approved Q-11.P4 period traceability, approved Q-11.P5 last-cent inversion rule, approved Q-11.P6 alternating residual-cent assignment, approved Q-11.P7 equally close cent-pair tie rule, approved Q-11.P8 treatment of pending 0.01 EUR differentials, approved Q-11.P9 residuals in 50/50 splits, approved Q-11.P10 HALF-UP as the general rounding mode |
| [accounting-journal.md](accounting-journal.md) | Double-entry journal, chart of accounts, posting recipes |
| [historical-data.md](historical-data.md) | Effective-dated rules, immutability, as-of reporting |
| [capital-attribution.md](capital-attribution.md) | Funding vs bank cash; eligible vs declared capital; approved Q-02.P1 initial-capital evidence and dual approval; approved Q-02.P2 review-status catalog; approved Q-02.P3 withheld-or-refused procedure; approved Q-02.P4 one recognition entry per initial-capital concept; approved Q-02.P5 supporting-document acceptance criteria; approved Q-02.P6 application of those rules to later, non-initial capital contributions; approved Q-02.P7 principles of the transition graph; approved T-00 creation of a capital concept; approved T-59 permanence in `PENDING_APPROVAL` |
| [capital-concept-transition-graph.md](capital-concept-transition-graph.md) | Approved T-01 through T-58 transition graph (2026-12-25): allowed, prohibited, and lifecycle rules T-57/T-58 with eight Q-02.P7 fields each |
| [equalization.md](equalization.md) | Gap tracking, approved 200.00 EUR monthly difference, approved EQ-8 applied-differential limit, open clarifications |
| [rounding-policy-workshop.md](rounding-policy-workshop.md) | Q-11 analysis; approved Q-11.P1 through Q-11.P10; Q-11 resolved and closed documentarily |
| [mortgage-calculations.md](mortgage-calculations.md) | Schedule inputs, interest/principal split, extraordinary repayments; Q-11.P9 50/50 residuals and Q-11.P10 HALF-UP approved; Q-09 schedule inputs still pending |
| [reversals-and-corrections.md](reversals-and-corrections.md) | Audit-preserving correction mechanisms |
| [examples-and-edge-cases.md](examples-and-edge-cases.md) | Worked numerical examples and edge cases |
| [unresolved-decisions.md](unresolved-decisions.md) | Domain decisions that require explicit approval; approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 recorded; Q-02 remains open; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md |
| [decision-workshop.md](decision-workshop.md) | Approved workshop outcomes and remaining questions, including Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 |

## Related artifacts

| Artifact | Role |
|----------|------|
| [specs/03-architecture/database-schema.md](../03-architecture/database-schema.md) | Logical schema (no Prisma yet) |
| [docs/architecture/decisions/](../../docs/architecture/decisions/) | ADRs for money, journal, funding, equalization, history, layers |
| [docs/open-questions.md](../../docs/open-questions.md) | Blocking product questions |
| [specs/00-product/glossary.md](../00-product/glossary.md) | Canonical vocabulary |

## Critical invariants

1. **A bank account is not an owner’s individual financial contribution.** Cash leaving the joint account does not automatically create 50/50 (or any) capital attribution.
2. **Funding attribution is explicit.** It is recorded separately from bank movements.
3. **Expenses, mortgage interest, and mortgage principal are different economic events.** Interest is an expense. Principal reduces a liability. Neither is automatically eligible capital.
4. **Legal ownership is unspecified.** It must not be inferred from expense allocation or capital totals.
5. **Internal equalization uses recognized eligible capital only.** The approved starting difference is 8293.00 EUR in favor of Beatriz. Official posted progress waits for remaining Q-02 recognition posting. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any recognition entry. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition entry. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: the supporting-document catalog is expanded and acceptance criteria are recorded; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions; later contributions keep their own classification and real date; extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts; approval of a later contribution does not automatically generate a recognition entry. Eligibility does not itself recognize initial capital. The approved monthly policy targets a 200.00 EUR net capital difference in favor of Kevin. EQ-8 limits the applied differential to `min(D_target, P, G)`. Q-11.P1 accounting priorities and Q-11.P2 joint determination of capital attributions are approved for rounding conflicts. Q-11.P3 Decimal calculations and whole-cent official accounting are approved. Q-11.P4 period traceability is approved. Q-11.P5 last-cent inversion rule is approved. Q-11.P6 alternating residual-cent assignment is approved, with Kevin as the first recipient. Q-11.P7 equally close cent-pair tie resolution is approved, using the Q-11.P6 sequence, with one residual consuming one turn. Q-11.P8 treatment of pending 0.01 EUR differentials is approved. Q-11.P9 residuals in 50/50 splits are approved, with independent capital and expense sequences starting with Kevin. Q-11.P10 HALF-UP is approved as the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02 or funding.
6. **Every balance is reproducible** from journal lines, effective-dated rules, and recognized capital records.
7. **Do not invent missing financial agreements, bank installment amounts, or legal percentages.**

## Confirmed, approved, and declared inputs

| Item | Value | Notes |
|------|-------|-------|
| Purchase price | 280000.00 EUR | Declared |
| Valuation | 315000.00 EUR | Declared; equity formula TBD (Q-16) |
| Mortgage principal | 252000.00 EUR | Declared |
| Interest | 2.05% fixed | Declared |
| Term | 360 months | Declared |
| Mortgage start | 2026-10-16 | Declared |
| Kevin initial eligible capital | 26407.00 EUR | Amounts, line items, and eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting pending |
| Beatriz initial eligible capital | 34700.00 EUR | Amounts, line items, and eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting pending |
| Approved starting difference | 8293.00 EUR in favor of Beatriz | Arithmetic consequence of approved amounts |
| Combined initial eligible capital | 61107.00 EUR | Arithmetic consequence of approved amounts |
| Monthly equalization difference | 200.00 EUR in favor of Kevin | Approved MVP policy; applied differential limited by `P` and by the remaining balance |
| Legal ownership shares | Unspecified | Q-04; do not invent |
| Monthly installment amount | Unspecified | Q-09; do not invent |

Approved initial line items, all eligible initial capital:

| Owner | Concept | Amount (EUR) | Eligibility | Economic group |
|-------|---------|--------------|-------------|----------------|
| Kevin | Arras | 20000.00 | Eligible initial capital | Purchase-price cash |
| Kevin | Tasación | 707.00 | Eligible initial capital | Other payment / expense |
| Kevin | Bróker hipotecario | 3000.00 | Eligible initial capital | Other payment / expense |
| Kevin | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| Beatriz | G.N.R. | 2500.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Entrada no financiada | 8000.00 | Eligible initial capital | Purchase-price cash |
| Beatriz | ITP | 19600.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Seguros del primer año | 1900.00 | Eligible initial capital | Other payment / expense |

Arithmetic:

```text
Approved initial eligible capital = 26407.00 + 34700.00 = 61107.00
Starting difference               = 34700.00 − 26407.00 = 8293.00
Purchase-price cash               = 20000.00 + 8000.00 = 28000.00
Purchase price − initial mortgage = 280000.00 − 252000.00 = 28000.00
Other payments and expenses       = 61107.00 − 28000.00 = 33107.00
```

Amount, composition, and eligibility are confirmed by both owners. Every listed concept is eligible initial capital. Journal posting of recognized capital remains gated on remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean these currently identified amounts are already posted. Q-02.P6 does not modify, recalculate, or reopen these already identified initial-capital concepts. T-00 does not assign `DRAFT` to those already identified initial concepts. No currently identified initial concept that has not yet been reviewed is assigned a review status. These amounts are not legal ownership shares and not property equity.

## Approval gate

Do not generate Prisma schema, migrations, or application code until this domain model and the decisions in [unresolved-decisions.md](unresolved-decisions.md) are resolved for the scope being implemented.
