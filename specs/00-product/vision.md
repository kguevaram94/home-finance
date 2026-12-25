
# Home Finance - Product Vision

## Purpose

Build a private web application to manage the complete financial
history of a jointly owned home.

The application acts as an independent accounting replica of the
joint bank account, adding individual ownership contribution tracking.

## Users

Two household members:

- Kevin.
- Beatriz.

Both users can access the application from desktop and mobile.

## Main objectives

1. Record every income and expense.
2. Import bank statements using CSV.
3. Reconcile imported movements.
4. Allocate expenses using configurable rules.
5. Separate expenses from property capital contributions.
6. Track mortgage principal and interest.
7. Register extraordinary mortgage repayments.
8. Track individual capital contributions.
9. Equalize initial contribution differences.
10. Preserve a complete audit history.
11. Store supporting documents.
12. Generate financial reports.

## Initial property

Purchase price: 280000 EUR.
Valuation: 315000 EUR.
Mortgage: 252000 EUR.
Interest: 2.05% fixed.
Term: 30 years.
Start date: 2026-10-16.

## Initial contributions

Amounts, line-item composition, and eligibility of every listed concept confirmed by both owners. These amounts supersede any earlier initial-contribution totals.

Kevin: 26407 EUR.
- Arras: 20000 EUR
- Tasación: 707 EUR
- Bróker hipotecario: 3000 EUR
- Inmobiliaria: 2700 EUR

Beatriz: 34700 EUR.
- Inmobiliaria: 2700 EUR
- G.N.R.: 2500 EUR
- Entrada no financiada: 8000 EUR
- ITP: 19600 EUR
- Seguros del primer año: 1900 EUR

Combined total: 61107 EUR.
Difference: 8293 EUR in favor of Beatriz.

Purchase-price cash inside those totals: 28000 EUR (arras 20000 EUR + entrada no financiada 8000 EUR).
Other payments and expenses: 33107 EUR.

Every listed concept is eligible initial capital. Traceability by owner and concept is retained.
These amounts are not property equity or legal ownership shares.
Approved Q-02.P1 records documentary evidence and dual approval of initial capital: every concept requires express approval by Kevin and Beatriz; eligibility does not imply accounting recognition; no recognition entry is generated before evidence or an identified exceptional declaration and both approvals. Approved Q-02.P2 records the review-status catalog. `APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate a recognition journal entry. Approved Q-02.P3 records the procedure when approval is withheld or refused. A `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Different concepts are not grouped into a single recognition entry. Approved Q-02.P5 records the expanded supporting-document catalog and the acceptance criteria for initial-capital payments. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition journal entry. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5. Later contributions keep their own classification and real date. Approved Q-02.P7 requires an explicit, justified, and audited transition graph among the review statuses. Approved T-00 records that a newly created capital concept is born in `DRAFT` and that creation does not generate a journal entry. Approved T-59 records permanence in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Remaining Q-02 questions and actual posting remain pending. These decisions do not mean the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. T-00 does not assign `DRAFT` to those already identified initial concepts.

## Capital equalization policy

Approved: a monthly net capital-contribution difference of 200 EUR in favor of Kevin.
The ordinary pending target is that Kevin’s capital attribution exceeds Beatriz’s by a net 200 EUR. This is not Kevin +200 EUR and Beatriz −200 EUR.
Mortgage interest is excluded. The total installment is unchanged.
If `P` is monthly amortized capital: `D_applied = min(D_target, P)`, and `D_applied` also never exceeds the pending equalization balance. Kevin `(P + D_applied) / 2`, Beatriz `(P − D_applied) / 2`. `D_target` starts at 200 EUR. An unapplied remainder stays pending for later periods.
Baseline estimate: 41 months at 200 EUR, then a final differential of 93 EUR. The remaining balance is recalculated each period.

## Key principle

The application must always distinguish:

- Bank balance.
- Household expenses.
- Individual financial contributions.
- Mortgage principal repayment.
- Property equity.
- Internal equalization balance.

These values must never be treated as interchangeable.

## Deployment

Self-hosted on UGREEN DXP2800 using Docker Compose.

Private remote access through Tailscale.
