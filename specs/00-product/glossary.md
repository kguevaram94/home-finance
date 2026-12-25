# Domain Glossary

Canonical vocabulary for Home Finance. Prefer these terms in specifications, ADRs, tests, and UI copy.

Status legend: **approved** = taken from current product inputs; **proposed** = suggested for consistency, awaiting confirmation.

---

## Actors and ownership

| Term | Status | Definition |
|------|--------|------------|
| Owner / Co-owner | approved | One of the two household members who share the property and mortgage. Currently: Kevin and Beatriz. |
| Partner | approved | Earlier placeholder for the second co-owner. Confirmed name: Beatriz. Login identity details remain Q-13. |
| Legal ownership share | proposed | Percentage of legal title in the property. Not yet specified; must not be inferred from expense allocation or capital contributions. Stored as unspecified/null until an approved agreement exists. |
| Financial layer | proposed | One of the seven separately tracked views: bank movements, household expenses, mortgage interest, mortgage principal, capital contributions, ownership, internal equalization. See `specs/01-domain/financial-layers.md`. |

---

## Money and balances (must stay distinct)

| Term | Status | Definition |
|------|--------|------------|
| Bank balance | approved | Cash position of a tracked bank account, reproducible from ledger entries. |
| Household expense | approved | Cost of running or maintaining the household/property that is **not** a capital contribution. |
| Individual financial contribution | approved | Money an owner puts toward shared finances or property capital, attributed to that owner. |
| Mortgage principal repayment | approved | Portion of a mortgage payment that reduces outstanding loan principal. |
| Mortgage interest | approved | Cost of borrowing; treated as an expense for allocation, never as eligible capital. |
| Property equity | approved | Economic interest in the property. Exact computation formula is not yet approved (Q-16). Must not be computed as valuation minus mortgage, or as confirmed initial contributions, until that formula is approved. |
| Internal equalization balance | approved | Running measure of how far owners are from equal recognized capital contributions. |
| Currency | proposed | EUR with cent precision (2 decimal places) unless a future rule says otherwise. |

---

## Contributions and equalization

| Term | Status | Definition |
|------|--------|------------|
| Confirmed initial contribution | approved | Amount each owner confirmed they contributed at acquisition. Kevin: 26407 EUR. Beatriz: 34700 EUR. Combined: 61107 EUR. Every listed concept is eligible initial capital. Journal posting remains gated on remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those amounts are already posted. |
| Documentary reconciliation | approved | Process of verifying contribution amounts and composition against supporting evidence. For the initial contributions, amount, composition, and eligibility are confirmed by both owners. Approved Q-02.P1 admits, among others, invoices, bank transfers, receipts, deeds, bank supporting documents, and other valid documents that prove the payment. When no supporting document exists, an identified exceptional declaration by the paying owner may be used; it requires both owners’ express approval and must never be presented as documentary evidence. Approved Q-02.P2 enumerates the review statuses `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`. Approved Q-02.P3 records the procedure when approval is withheld or refused: remaining `PENDING_APPROVAL` if neither owner has approved and no partial approval exists; moving to `PARTIALLY_APPROVED` when one owner has approved and the other has not yet pronounced; moving to `REJECTED` if either owner rejects, recording the owner, date, and reason. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 expands the supporting-document catalog and records acceptance criteria: the document must allow reasonable verification that the payment was made and identification of amount, date, concept, and payer or attributed owner; a payment-obligation document does not by itself prove payment; incomplete, ambiguous, or contradictory documents require additional review; unlisted documents may be accepted through review and approval by both owners; a screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically sufficient documentary evidence; when no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence; documentary acceptance does not replace express approval by both owners and does not automatically generate a journal entry. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5. Later contributions keep their own classification and real date. Approved Q-02.P7 requires an explicit, justified, and audited transition graph among those review statuses. Approved T-00: every new capital concept is born in `DRAFT` and creation does not generate a journal entry. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`; mere passage of time does not change status, create a version, or generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Remaining Q-02 questions stay open. |
| Recognized capital contribution | approved | Contribution amount accepted by the system after classification/approval rules. Initial eligible capital posts as recognized only after remaining Q-02 completion. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before recognition. Approved Q-02.P2: dual approval reaches `APPROVED` when recognition requirements are met; recognized journal capital is `POSTED` only after the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Approved Q-02.P4: each posted initial-capital concept has its own recognition journal entry; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: later, non-initial capital contributions are also subject to Q-02.P1 through Q-02.P5; later contributions keep their own classification and are never recorded as initial capital; each later contribution keeps its real date; approval of a later contribution does not automatically generate a recognition entry. Approved Q-02.P7: no transition may generate a journal entry merely because the concept reaches `APPROVED`; `POSTED` requires the corresponding recognition entry. Approved T-00: creation of a new capital concept does not generate a recognition entry. Approved T-59: mere passage of time does not generate a recognition entry. |
| Eligible capital contribution | approved | Recognized capital that counts toward equalization. Includes every listed initial-contribution concept, mortgage principal actually funded by an owner, extraordinary principal repayments, and other contributions explicitly approved for inclusion. |
| Ineligible amount | approved | Amount that does not reduce the equalization difference. Interest is never eligible. Later ordinary taxes, community fees, utilities, insurance, and ordinary maintenance remain ineligible. The approved initial schedule is a specific exception for those listed acquisition concepts. |
| Capital equalization | approved | Business objective: equalize accumulated recognized capital of both owners. |
| Equalization policy | approved | MVP rule: monthly net capital-contribution difference of 200 EUR in favor of Kevin. `D_applied = min(D_target, P)`, and `D_applied` also never exceeds the pending equalization balance. Kevin `(P + D_applied) / 2` and Beatriz `(P − D_applied) / 2`. Last period limited to the remaining balance. Catalog alternatives remain available for a later approved policy change. |
| Funding attribution | approved | Explicit record of which owner funded a payment. Must not be inferred solely from the joint bank account. |
| Funding mode | proposed | Split-level mode: `unattributed`, `joint_pool`, `owner`, or `external`. See domain capital-attribution spec. |
| Joint pool funding | proposed | Payment from shared cash without claiming individual capital credit for that payment. |
| Approved starting equalization difference | approved | 8293 EUR in favor of Beatriz (`34700 − 26407`), from approved initial eligible capital. |
| Recognized equalization gap | proposed | Gap from recognized eligible capital totals; official basis for catch-up progress. Sign convention: Beatriz recognized eligible − Kevin recognized eligible. Recalculated each period; not a stored 42-month duration. |
| Monthly capital difference | approved | Net difference between the two owners’ monthly capital attributions. Ordinary pending target: 200 EUR in favor of Kevin. Applied value is `D_applied`. |
| Funding trail | proposed | Record of money an owner made available to the household, with a remaining unapplied amount. Used to recognize capital once if the linked-trail model (CR-C) is approved. |
| Capital recognition | proposed | Explicit acceptance of an amount into an owner’s recognized capital. Separate from bank posting and from expense allocation. |
| Allocation application | proposed | Persisted owner share amounts produced by the allocation rule effective on a transaction date. |

---

## Banking and ledger

| Term | Status | Definition |
|------|--------|------------|
| Joint bank account | approved | Shared account whose movements are tracked as the primary cash ledger for household finances. |
| Bank movement / bank transaction | approved | Imported or manually recorded cash movement on a bank account. |
| Classification | approved | Explicit assignment of a transaction (or split) to a financial category and treatment (expense, capital, transfer, mortgage component, etc.). |
| Reconciliation | approved | Matching imported bank movements to classified ledger effects and confirming completeness. |
| Reconciled transaction | approved | Transaction confirmed against bank evidence; must not be deleted. Corrections are auditable. |
| Transfer | approved | Movement between accounts that must not create artificial income or expense. |
| Ledger / journal entry | proposed | Immutable, balanced accounting entry used to reproduce every balance. Exact double-entry model is proposed in ADR-0003. |
| Correction / reversal | approved | Auditable adjustment that preserves history instead of deleting reconciled data. |

---

## Expenses and allocation

| Term | Status | Definition |
|------|--------|------------|
| Expense allocation rule | approved | Configurable split of an expense category between owners, with an effective date. Historical rules must not be retroactively overwritten. |
| Shared mortgage expenses | approved | Non-interest mortgage-related shared costs allocated 50/50 by default. Exact subcategory list is not fully enumerated. |
| Community | approved | Community / comunidad fees; default allocation 50/50. |
| IBI | approved | Property tax (Impuesto sobre Bienes Inmuebles); default allocation 50/50. |
| Home insurance | approved | Property insurance premiums; default allocation 50/50. |
| Utilities | approved | Shared utility costs; default allocation 50/50. |
| Maintenance | approved | Ordinary maintenance; default allocation 50/50; not eligible capital. |
| Category | proposed | Named expense or capital classification bucket used by allocation and reporting. |

---

## Mortgage

| Term | Status | Definition |
|------|--------|------------|
| Mortgage | approved | Loan secured on the property. Initial principal 252000 EUR, fixed interest 2.05%, term 30 years (360 months), start date 2026-10-16. Monthly installment amount, payment day, and first installment date are not yet specified. |
| Amortization | approved | Scheduled reduction of mortgage principal over the term. |
| Extraordinary repayment | approved | Unscheduled principal repayment that reduces outstanding mortgage principal. Eligible capital when funded by an owner. |
| Purchase price | approved | 280000 EUR. |
| Valuation | approved | 315000 EUR (reference valuation; usage in equity formulas is not yet approved). |

---

## Documents and reporting

| Term | Status | Definition |
|------|--------|------------|
| Supporting document | approved | File evidence attached to contributions, expenses, mortgage events, or reconciliations. |
| Financial report | approved | Derived view of balances, allocations, mortgage position, contributions, or equalization. Totals must be computed server-side from ledger data. |

---

## Deployment (non-domain but product-relevant)

| Term | Status | Definition |
|------|--------|------------|
| NAS host | approved | UGREEN DXP2800 running the stack via Docker Compose. |
| Tailscale access | approved | Private remote access path to the application; PostgreSQL must not be exposed publicly. |
