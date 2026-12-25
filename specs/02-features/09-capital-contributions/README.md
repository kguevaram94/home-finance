# Feature: Capital Contributions

- Status: **draft / blocked**
- Spec: not written yet

## Purpose

Record, document, and recognize individual capital contributions separately from expenses.

## Known approved constraints

- Approved initial eligible capital: Kevin 26407 EUR; Beatriz 34700 EUR
- Amount, composition, and eligibility of every listed initial concept are confirmed
- Traceability by owner and concept is required
- Eligible vs ineligible categories are defined at a high level
- Approved initial capital is not property equity or legal ownership
- Journal posting of initial recognition remains gated on remaining Q-02 completion
- Approved Q-02.P1: every initial-capital concept requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz; eligibility does not imply accounting recognition; the currently identified amounts are not yet posted
- Approved Q-02.P2: review statuses are `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`. `APPROVED` and `POSTED` are distinct. Dual approval does not automatically generate a recognition entry. The currently identified amounts are not yet posted
- Approved Q-02.P3: if neither owner has approved and no partial approval exists, the concept remains `PENDING_APPROVAL`; one approval with the other owner not yet pronounced moves it to `PARTIALLY_APPROVED`; either owner's rejection moves it to `REJECTED`, recording the owner, date, and reason; a `REJECTED` concept cannot generate any journal entry; reprocessing requires a new corrected version that keeps a reference to the previous concept and its complete history and again undergoes Q-02.P1 and Q-02.P2. Previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred. No currently identified initial concept that has not yet been reviewed is assigned a review status
- Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Each qualifying concept may generate its own entry. Each entry keeps traceability to origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Different concepts are not grouped into a single recognition entry. Correction or substitution of one concept does not silently modify other concepts or their entries. Approval does not automatically generate an entry. `POSTED` is reached only when the corresponding recognition entry exists. The currently identified amounts are not yet posted
- Approved Q-02.P5: the supporting-document catalog is expanded and acceptance criteria are recorded. A document must allow reasonable verification of payment and identification of amount, date, concept, and payer or attributed owner. A payment-obligation document does not by itself prove payment. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. The currently identified amounts are not yet posted
- Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions. Later contributions keep their own classification and are never recorded as initial capital. Each later contribution keeps its real date. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Approval of a later contribution does not automatically generate a recognition entry. The currently identified amounts are not yet posted
- Approved Q-02.P7: the lifecycle of capital concepts must have an explicit, justified, and audited transition graph among the Q-02.P2 states. Candidate transitions are not approved by this principle. No transition may generate a journal entry merely because the concept reaches `APPROVED`. `POSTED` requires the corresponding recognition entry. The currently identified amounts are not yet posted
- Approved T-00: every new capital concept is born in `DRAFT`. Creation identifies nature and attributed owner, is recorded in history, and does not generate accounting recognition or a journal entry. T-00 does not assign `DRAFT` to any currently identified initial concept
- Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Mere passage of time does not change status, create a new version, or generate a journal entry. Later approvals and rejections require explicit and audited actions. T-59 is a permanence rule, not a transition between distinct states. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md

## Eligible (approved list)

- Every listed initial-contribution concept
- Mortgage principal actually funded by an owner
- Extraordinary mortgage principal repayments
- Other capital contributions explicitly approved for inclusion

## Not eligible (approved list)

- Mortgage interest always
- Later ordinary taxes, community fees, utilities, insurance, ordinary maintenance

The initial-schedule approval of ITP and first-year insurance does not change those ordinary rules.

## Blockers

- Remaining Q-02 questions after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59, including actual posting of the currently identified initial amounts and application of the approved transition graph to each currently identified initial concept. Candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md
- Q-22 / Q-23 capital recognition timing and funding trail (ADR-0010)

## Next step

Resolve remaining Q-02 questions, then write `spec.md`. Eligibility of the initial concepts is already approved. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved. Q-02 is not closed. Candidate review-status transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.
