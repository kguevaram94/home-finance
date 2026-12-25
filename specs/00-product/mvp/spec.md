# Home Finance — MVP specification

**Status:** approved  
**Revision:** 2026-12-25 (decision-gap closure under [Kevin delegation](../../../docs/decisions/2026-12-25-mvp-defaults-delegation.md))

## 1. Purpose and users

Home Finance is a private household financial application for two property co-owners, **Kevin** and **Beatriz**. MVP scope: one property, EUR-only ledger, joint bank account as primary cash pool, mortgage tracking, explicit funding and capital recognition, 50/50 shared expenses, capital equalization per approved policy, documents, and four core reports.

Private deployment: UGREEN DXP2800 NAS, Docker Compose, Tailscale network access, application-level authentication.

See [vision.md](../vision.md) and [glossary.md](../glossary.md).

## 2. In-scope capabilities (MVP)

1. **Ledger & import** — Joint bank account; configurable CSV import; duplicate detection; transaction classification.
2. **Funding & capital** — `FundingTrail` (CR-C); capital concept lifecycle (`Q-02`); dual approval; no auto-`POSTED` on installment post.
3. **Mortgage** — French amortization projection (configurable); bank actuals win; interest 50/50; principal via EQ-8 + funding trail.
4. **Equalization** — Monthly `D_target` 200.00 EUR; dynamic gap `G`; extraordinary repayments; versioned future policies.
5. **Expense settlement view** — Inter-owner expense balance isolated from `G`.
6. **Reports & ops** — Four MVP reports; document storage; daily backup script documented.

## 3. Approved decisions (2026-12-25 defaults)

Prior approvals remain authoritative; this section closes remaining gaps only.

### 3.1 Capital recognition & funding

| ID | Approved default |
|----|------------------|
| **Q-22** | **CR-C (Linked trail).** Owner personal→joint transfer opens/increments a `FundingTrail` (cash up, capital unchanged). Eligible use (mortgage principal, extraordinary repayment, approved capital concept) consumes trail and recognizes capital once. ADR-0010 **accepted**. |
| **Q-23 / Q-07 / CA-3** | Owner-funded principal from joint account requires linking the owner’s split to a `FundingTrail` with available balance, or a documented dual-approved exception (Q-02.P1/P6). Two-owner principal uses two splits. |
| **EQ-3** | EQ-8 computes monthly target attribution of amortized principal `P`. Accounting recognition is backed by each owner’s `FundingTrail` (or approved exception), separate from 50/50 expenses/interest (`joint_pool`). |
| **CA-1** | Default funding mode for new joint outflows: **`unattributed`** until manual classification (`joint_pool` or `owner`). |
| **CA-2** | No automatic `POSTED` on installment post. Owner-funded principal may create **`DRAFT`** capital concept per T-00/Q-02.P6; explicit approval and posting through **T-41** (when T-01–T-58 are approved) / Q-02 workflow. |

### 3.2 Equalization

| ID | Approved default |
|----|------------------|
| **Q-04 / EQ-4** | Equalization targets **equal recognized eligible capital** only. `PropertyOwner.legalSharePercent` optional, separate, default unspecified until entered; does not alter equalization math. |
| **EQ-5 / EQ-6** | Beatriz may contribute and have capital recognized during Kevin’s catch-up. New recognized Beatriz capital **increases `G` dynamically**; monthly target remains **`D_target` = 200.00 EUR** until `G = 0`. |
| **EQ-7** | Policy suggestions require **manual confirmation**; never auto-post. |
| **Extraordinary repayments** | CR-C + Q-02.P6; adjust recognized capital; recompute `G` on `POSTED`; independent of monthly 200.00 EUR ordinary differential. |
| **Future equalization policy** | **Versioned, effective-dated `EqualizationPolicy`** records; immutable history; changes apply only to future periods. |

### 3.3 Banking, income, settlement

| ID | Approved default |
|----|------------------|
| **Q-05** | Configurable CSV import profiles (booking date, value date, amount/debit-credit, description, reference, currency); generic Spanish-bank template (comma/semicolon, `,` decimal). |
| **Q-06 / Q-27** | MVP: **joint bank account** primary ledger; **external_owner_payment** / off-joint clearing for direct owner-paid outflows with evidence (Q-02.P1/P5). No full personal-bank ledger sync in MVP. |
| **Q-08** | Duplicate key: SHA-256 of `(bankAccountId, bookingDate, exactDecimalAmount, normalizedDescription, externalReferenceOrRowOccurrenceIndex)`; manual review override for same-day identical rows. |
| **Q-21** | **Separate inter-owner expense settlement view** (50/50 allocations vs who paid); strictly isolated from capital equalization `G`. |
| **Q-25** | Income catalog: `owner_transfer_in`, `rental_income`, `bank_interest`, `refund_rebate`, `other_income`, `unclassified_inflow`. Default **`unclassified_inflow`**; never default to capital. |
| **Q-26** | **`bookingDate`** default for allocation and as-of reporting; optional audited **`effectiveDateOverride`**. |

### 3.4 Mortgage, money, equity, opening

| ID | Approved default |
|----|------------------|
| **Q-09** | **French amortization**, monthly compounding `annualRate / 12`, **HALF-UP** to cents (Q-11.P10). Payment day, first installment, actual installment, fees: **runtime configuration only**. |
| **Q-10** | Shared mortgage expense subcategories: `mortgage_interest`, `mortgage_life_insurance`, `mortgage_home_insurance`, `mortgage_bank_fees`, `property_tax_ibi`, `community_fees`, `utilities`, `ordinary_maintenance`, `other_shared_expense`. |
| **Q-12** | **Single property** MVP; schema keyed by `propertyId`. |
| **Q-16** | Equity report: **(a)** Book/Cost — `purchasePrice − remainingMortgagePrincipal` plus recognized capital breakdown; **(b)** optional **Estimated Market Equity** — `latestOptionalValuation − remainingMortgagePrincipal` as-of date; clearly labeled; never conflate recognized capital with market equity. |
| **Q-20** | **EUR-only** permanently for MVP (`currency = 'EUR'`, Decimal / integer cents). |
| **Q-24** | Opening journal from **runtime** bank opening balance; mortgage liability **252000.00 EUR**; optional property asset **280000.00 EUR** (balanced via opening equity/clearing). Initial capital concepts (Kevin **26407.00**, Beatriz **34700.00**) remain individually reviewable/postable via Q-02; not auto-posted. |
| **Q-28** | **Bank actuals win** over projection when advice differs; projection stored separately for variance. |
| **EQ-M1** | Per extraordinary repayment: configurable **`REDUCE_TERM`** vs **`REDUCE_INSTALLMENT`**; default **`REDUCE_TERM`**. |

### 3.5 Identity, auth, operations, reports

| ID | Approved default |
|----|------------------|
| **Q-13** | Two owner accounts via seed; display names Kevin and Beatriz; **emails from env at deploy** (never invented in repo). |
| **Q-14** | **Tailscale** private access + **Argon2id** password hashing + HTTP-only secure session cookies; every action attributed to Kevin or Beatriz. ADR-0005 **accepted** (Option B refined). |
| **Q-15** | Both owners **equal admins**; **dual approval** mandatory for capital concept recognition (Q-02). |
| **Q-17** | Documents: NAS path **`/data/documents`**, SHA-256 checksums, MIME allowlist (`application/pdf`, `image/jpeg`, `image/png`, `image/webp`, `text/csv`), max **25 MB** per file. |
| **Q-18** | Daily **`pg_dump`** + `/data/documents` backup in Compose/NAS docs; target **RPO 24h**, **RTO 2h**. |
| **Q-19** | Four MVP reports: (1) Capital & Equalization Dashboard, (2) Monthly Cashflow & 50/50 Expense Split (+ expense settlement), (3) Mortgage Schedule vs Bank Actuals, (4) Audit Ledger & Capital Concept Review Log. |

## 4. Remaining open items (not closed by 2026-12-25)

| Item | Status |
|------|--------|
| **Q-02** transition graph | Candidate transitions **T-01 through T-58** remain `PENDIENTE` until bilateral approval ([decision-workshop.md](../../01-domain/decision-workshop.md)). |
| **Initial concept posting** | Each listed initial concept requires evidence, dual approval, and explicit `POSTED` per Q-02; amounts/eligibility already approved (Q-03). |
| **Runtime inputs** | Bank CSV profile tuning, opening bank balance, installment amount, emails, optional valuation and legal share. |

## 5. Non-functional requirements

- TypeScript strict; Decimal (`decimal.js`) for money; PostgreSQL source of truth; Zod validation on inputs.
- Modular monolith: domain / application / infrastructure / presentation.
- Tests per [.cursor/rules/testing.mdc](../../../.cursor/rules/testing.mdc).
- No deletion of reconciled transactions; corrections auditable.

## 6. Acceptance criteria (MVP complete)

1. Kevin and Beatriz can sign in (Tailscale + app auth); all mutations audited by user id.
2. Import joint bank CSV with duplicate detection and classification workflow.
3. Fund mortgage principal via trails without double-counting transfer and principal.
4. Run EQ-8 equalization with Q-11 rules on posted periods.
5. Complete capital concept dual approval through to optional `POSTED` journal entry (per approved transitions as they land).
6. Generate four MVP reports including expense settlement isolated from `G`.
7. Store documents with checksum validation; backup documentation executable on NAS.

## 7. Cross-references

- Domain: [specs/01-domain/](../../01-domain/)
- Architecture: [docs/architecture/](../../../docs/architecture/)
- Implementation plan: [plan.md](plan.md)
- Task breakdown: [tasks.md](tasks.md)