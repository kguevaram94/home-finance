# Domain Glossary

Canonical vocabulary for Home Finance. Prefer these terms in specifications, ADRs, tests, and UI copy.

Status legend: **approved** = taken from current product inputs; **proposed** = suggested for consistency, awaiting confirmation.

---

## Actors and ownership

| Term | Status | Definition |
|------|--------|------------|
| Owner / Co-owner | approved | One of the two household members who share the property and mortgage. Currently: Kevin and Partner. |
| Partner | approved | Second co-owner. Display name and identity details are not yet finalized. |
| Legal ownership share | proposed | Percentage of legal title in the property. Not yet specified; must not be inferred from expense allocation or capital contributions. |

---

## Money and balances (must stay distinct)

| Term | Status | Definition |
|------|--------|------------|
| Bank balance | approved | Cash position of a tracked bank account, reproducible from ledger entries. |
| Household expense | approved | Cost of running or maintaining the household/property that is **not** a capital contribution. |
| Individual financial contribution | approved | Money an owner puts toward shared finances or property capital, attributed to that owner. |
| Mortgage principal repayment | approved | Portion of a mortgage payment that reduces outstanding loan principal. |
| Mortgage interest | approved | Cost of borrowing; treated as an expense for allocation, never as eligible capital. |
| Property equity | approved | Economic interest in the property (conceptually valuation/purchase context minus outstanding mortgage, plus recognized capital effects as defined later). Exact computation formula is not yet approved. |
| Internal equalization balance | approved | Running measure of how far owners are from equal recognized capital contributions. |
| Currency | proposed | EUR with cent precision (2 decimal places) unless a future rule says otherwise. |

---

## Contributions and equalization

| Term | Status | Definition |
|------|--------|------------|
| Declared initial contribution | approved | Amount each owner states they contributed at acquisition. Kevin: 23267 EUR. Partner: 43267 EUR. |
| Documentary reconciliation | approved | Process of verifying declared amounts against supporting documents before treating them as recognized. Pending for initial contributions. |
| Recognized capital contribution | approved | Contribution amount accepted by the system after classification/approval rules. Declared amounts are not automatically recognized. |
| Eligible capital contribution | approved | Recognized capital that counts toward equalization. Includes mortgage principal actually funded by an owner, extraordinary principal repayments, and other contributions explicitly approved for inclusion. |
| Ineligible amount | approved | Amount that does not reduce the equalization difference (interest, taxes, community fees, utilities, insurance, ordinary maintenance). |
| Capital equalization | approved | Business objective: Kevin contributes additional eligible capital until both owners reach equal recognized capital contributions. |
| Equalization policy | approved (existence) / proposed (mechanism) | Configurable rule that defines how Kevin’s additional contributions are sized over time. Mechanism options are listed; none is approved for implementation yet. |
| Funding attribution | approved | Explicit record of which owner funded a payment. Must not be inferred solely from the joint bank account. |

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
| Mortgage | approved | Loan secured on the property. Initial principal 252000 EUR, fixed interest 2.05%, term 30 years (360 months), start date 2026-10-16. |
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
