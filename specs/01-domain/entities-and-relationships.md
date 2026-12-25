# Entities and Relationships

Status: **proposed**

Currency for all monetary fields: EUR (see [money-precision.md](money-precision.md)).  
Layer separation: [financial-layers.md](financial-layers.md).

The prompt requires the entities below. Supporting records (`FundingTrail`, `AllocationApplication`, `JournalEntry`, `LedgerAccount`, `EqualizationPolicy`) exist so cash, funding, allocation, and capital remain independently traceable.

---

## 1. Entity responsibilities

### Property

Represents the jointly owned home that anchors household financial history.

Responsibilities:

- Hold acquisition reference data (purchase price, valuation reference).
- Scope mortgages, bank accounts, documents, and reports.
- Never store derived balances as source of truth. Equity is computed only after Q-16.

Approved seed values (declared):

| Field | Value |
|-------|-------|
| Purchase price | 280000.00 EUR |
| Valuation | 315000.00 EUR |

Open: equity formula (Q-16); legal ownership share (Q-04); purchase date.

---

### Owner

A co-owner of the property. Currently two: Kevin and Beatriz.

Responsibilities:

- Identify the person for attribution, allocation, capital, and equalization.
- Never act as a cash ledger. An Owner has no bank balance.

Distinctions:

| Concept | Belongs to |
|---------|------------|
| Who is attributed capital | Owner + CapitalContribution |
| Where cash sits | BankAccount |
| Who funded a payment | Funding attribution on a split / FundingTrail |
| Legal title share | PropertyOwner.legalSharePercent (nullable; do not invent) |

Beatriz’s login identity is unspecified (Q-13).

---

### PropertyOwner (membership)

Links an Owner to a Property.

Responsibilities:

- Record membership.
- Hold `legalSharePercent` only when an approved legal figure exists.
- Leave `legalSharePercent` null while Q-04 is open.

MVP assumption: exactly two owners on one property.

---

### BankAccount

A tracked cash account. MVP assumption: at least the joint household account. Personal accounts remain TBD (Q-06).

Responsibilities:

- Represent the cash vessel whose movements are imported or entered.
- Provide the bank-side identity for Transactions and BankImports.
- Support a derived bank balance from posted journal effects.

Paying from a `BankAccount` does not imply capital attribution. The joint account is a shared cash pool.

No authoritative stored balance is required. Any cache must be rebuildable from the journal.

---

### Transaction

A single bank movement on a BankAccount.

Responsibilities:

- Capture bank evidence: booking date, value date, amount, direction, counterparty, reference, description.
- Carry lifecycle state (see [transaction-lifecycle.md](transaction-lifecycle.md)).
- Link to TransactionSplits that classify economic meaning.
- Link to optional BankImport origin and Documents.
- Never be hard-deleted once reconciled.

A Transaction answers: *what cash moved on which account?*  
It does not answer: *whose capital is this?*

Proposed amount storage: `amount >= 0` plus `direction` (`debit` | `credit`).

---

### TransactionSplit

A classified portion of a Transaction amount.

Responsibilities:

- Partition the transaction into economic treatments.
- Reference ExpenseCategory when the split is an expense, including mortgage interest.
- Carry explicit funding attribution when capital may be claimed, and whenever policy requires knowing who funded the cash.
- Sum of active split amounts must equal the parent transaction amount.

Treatments:

| Treatment | Layer |
|-----------|-------|
| `expense` | Household expense |
| `mortgage_interest` | Mortgage interest (expense) |
| `mortgage_principal` | Mortgage principal (liability reduction) |
| `extraordinary_principal` | Mortgage principal (unscheduled) |
| `capital_contribution` | Capital, subject to recognition |
| `owner_transfer_in` / `owner_transfer_out` | Bank movement; funding trail possible |
| `internal_transfer` | Bank movement between tracked accounts |
| `income` | Inflow; not capital unless later classified as such |
| `refund` | Reversal of a prior expense or payment, classified explicitly |
| `uncategorized` | Unknown; cannot produce capital recognition |

Funding attribution fields:

| Field | Meaning |
|-------|---------|
| `fundingMode` | `unattributed` \| `joint_pool` \| `owner` \| `external` |
| `fundingOwnerId` | Required when `fundingMode = owner` |
| `fundingTrailId` | Optional link to a FundingTrail amount consumed by this split |

Rules:

- `joint_pool` means shared cash paid, with no personal capital credit for this payment.
- `owner` means that owner personally funded this amount.
- One split has at most one funding owner. Divided funding uses multiple splits.
- Mortgage principal with `joint_pool` reduces liability and creates no eligible capital.
- Mortgage principal with `owner` may become eligible capital only after recognition rules.

Eligibility is derived from treatment + funding + recognition status. It is not a free-form user flag, except through an explicit approved override that writes AuditLog.

---

### ExpenseCategory

Named classification bucket for household/property costs.

Responsibilities:

- Provide stable keys for allocation and reporting.
- Remain distinct from capital contribution kinds.
- Default `isCapitalEligible` to false for the approved ineligible list.

Approved default keys and 50/50 intent:

- `mortgage_interest`
- `shared_mortgage_expense` (subtypes TBD — Q-10)
- `community`
- `ibi`
- `home_insurance`
- `utilities`
- `maintenance`

---

### AllocationRule

Versioned rule describing how an ExpenseCategory amount is shared between owners.

Responsibilities:

- Store share percentages per owner for a category.
- Carry `effectiveFrom` and optional `effectiveTo`.
- Never overwrite a past effective period in place.

Approved default: 50/50 for the listed shared categories.

Allocation answers: *how should this expense be shared for reporting?*  
It is not funding attribution, capital recognition, ownership, or equalization.

---

### AllocationApplication

Persisted result of applying the rule that was effective on the allocation date.

Responsibilities:

- Record each owner’s share amount for a posted expense split.
- Make historical reports reproducible without recomputing from the current rule.
- Preserve residual-cent assignment. Approved Q-11.P9: residuals of 50/50 expense splits follow an independent alternating sequence starting with Kevin; the counter advances only when a real residual exists; exact splits without a residual do not consume or modify the turn. This sequence is independent of the 50/50 capital sequence and of the Q-11.P6 / Q-11.P7 equalization sequence. Approved Q-11.P10: HALF-UP is the general rounding mode; Q-11.P9 prevails over HALF-UP for assigning 50/50 residuals. Historical share amounts stay as stored.

Shares must sum exactly to the split amount.

---

### Mortgage

Loan secured on the Property.

Responsibilities:

- Store contractual terms: initial principal, fixed annual rate, term in months, start date, currency.
- Anchor installments and amortization schedule lines.
- Expose outstanding principal as a derived balance from posted principal reductions.

Approved declared terms:

| Field | Value |
|-------|-------|
| Initial principal | 252000.00 EUR |
| Annual interest | 2.05% fixed |
| Term | 360 months |
| Start date | 2026-10-16 |

Open: payment day, first installment date, amortization method, day-count, fees (Q-09). Monthly payment amount is unknown.

---

### MortgageInstallment

A scheduled or recorded payment occurrence against a Mortgage.

Responsibilities:

- Represent one due payment (period index, due date, expected total when known).
- Link to the bank Transaction(s) that settled it when paid.
- Link to the MortgageAmortization breakdown for that period.
- Support status: `scheduled` | `due` | `paid` | `partially_paid` | `skipped`.

Expected amounts remain empty until Q-09 is answered. Do not seed invented installment figures.

---

### MortgageAmortization

Interest/principal breakdown for a mortgage period.

Responsibilities:

- Store period number, opening principal, interest, principal, closing principal, payment amount.
- Remain reproducible from mortgage terms + extraordinary repayment history + approved Q-11.P10 HALF-UP rounding.
- Separate interest (expense) from principal (liability reduction).

Schedule lines are loan math. Cash appears when linked Transactions post.  
When bank actuals differ from the projection, posting follows Q-28. Until then, bank evidence is recorded and the variance is left unresolved rather than silently forced to the projection.

---

### CapitalContribution

An owner’s contribution toward property capital, recognized or pending recognition.

Responsibilities:

- Record declared vs recognized amounts and eligibility.
- Link to supporting Documents and optional source splits / funding trails.
- Approved Q-02.P1: for initial-capital concepts, retain concept, amount, attributed owner, payment date, evidence type, document reference when present, declaration when applicable, review status, and identity and date of each approval. A declaration without documentary evidence must never be presented as documentary evidence.
- Approved Q-02.P2: allowed review statuses are `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`. `APPROVED` and `POSTED` are distinct. Dual approval does not automatically generate a recognition entry. `POSTED` is reached only when the corresponding recognition entry has been generated. Later corrections preserve history. Substituted concepts keep a reference to the replacing version.
- Approved Q-02.P3: if neither owner has yet approved and no partial approval exists, the concept remains `PENDING_APPROVAL`; one approval with the other owner not yet pronounced moves it to `PARTIALLY_APPROVED`; either owner's rejection moves it to `REJECTED` and records the owner, date, and reason. A `REJECTED` concept cannot generate any journal entry. Reprocessing requires a new corrected version that keeps a reference to the previous concept and its complete history and again undergoes Q-02.P1 and Q-02.P2. Previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred.
- Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Each entry keeps traceability to origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Different concepts are not grouped into a single recognition entry. Correction or substitution of one concept does not silently modify other concepts or their entries. `POSTED` is reached only when the corresponding recognition entry exists.
- Approved Q-02.P5: supporting documents for initial-capital payments must allow reasonable verification that the payment was made and identification of amount, date, concept, and payer or attributed owner. A payment-obligation document does not by itself prove payment. Traceability retains document reference, type, amount, date, concept, attributed payer, and review result. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry.
- Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions. Later contributions keep their own classification and are never recorded as initial capital. Each later contribution keeps its real date. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts.
- Approved Q-02.P7: the lifecycle of capital concepts must have an explicit, justified, and audited transition graph among the Q-02.P2 states. Each transition must document origin, destination, conditions, action, authorized actor, required evidence and approvals, history and version effects, and accounting-recognition effects. No transition may generate a journal entry merely because the concept reaches `APPROVED`. `POSTED` requires the corresponding recognition entry. The candidate transitions were approved as T-01 through T-58 on 2026-12-25; see [capital-concept-transition-graph.md](capital-concept-transition-graph.md).
- Approved T-00: every new capital concept is born in `DRAFT`. Creation identifies nature and attributed owner, is recorded in history, and does not generate accounting recognition or a journal entry. T-00 does not assign `DRAFT` to any currently identified initial concept.
- Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Mere passage of time does not change status, create a new version, or generate a journal entry. Later approvals and rejections require explicit and audited actions. T-59 is a permanence rule, not a transition between distinct states. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.
- Remain separate from household expenses.
- Feed equalization only when status is `recognized` and the contribution is eligible. Approved Q-02.P2: for initial-capital concepts, equalization uses posted recognized capital after the concept is `POSTED`, not merely `APPROVED`. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition. Approved Q-02.P4: `POSTED` is reached only when the corresponding recognition entry for that concept exists.

Earlier proposed statuses, retained as analysis and not the approved Q-02.P2 catalog:

| Status | Meaning |
|--------|---------|
| `declared` | Stated or amount-confirmed; not accepted for equalization |
| `pending_review` | Proposed: review opened. Approved Q-02.P1 allows documentary evidence or an identified exceptional declaration when no supporting document exists. Approved Q-02.P5 records acceptance criteria for supporting documents |
| `recognized` | Accepted into the capital ledger. Approved Q-02.P1: only after evidence or the declaration and both Kevin and Beatriz approvals |
| `rejected` | Not accepted; retained for audit |
| `reversed` | Previously recognized; reversed by correction |

Approved Q-02.P2 review statuses for initial-capital concepts:

| Status | Meaning |
|--------|---------|
| `DRAFT` | Concept still incomplete |
| `PENDING_EVIDENCE` | Documentation or declaration missing |
| `PENDING_APPROVAL` | Evidence available, approvals missing |
| `PARTIALLY_APPROVED` | One owner has approved and the other has not yet |
| `REJECTED` | Some owner has rejected the concept |
| `APPROVED` | Both owners have approved and recognition requirements are met |
| `POSTED` | The accounting recognition entry has been generated |
| `SUPERSEDED` | Concept replaced by a corrected version, preserving history |

Kinds:

| Kind | Typical source |
|------|----------------|
| `initial_declared` | Acquisition initials; amounts now confirmed |
| `mortgage_principal` | Owner-funded installment principal |
| `extraordinary_principal` | Owner-funded unscheduled principal |
| `explicit_capital` | Other approved capital contribution |
| `other_approved` | Later approved inclusion |

Approved initial eligible capital (eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting pending; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md):

| Owner | Approved amount | Status |
|-------|-----------------|--------|
| Kevin | 26407.00 EUR | eligible; not yet journal-`recognized` until remaining Q-02 completion |
| Beatriz | 34700.00 EUR | eligible; not yet journal-`recognized` until remaining Q-02 completion |

Each initial concept remains traceable by owner and concept. Approved amounts are not property equity and not legal ownership. Journal recognition waits for remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean these amounts are already posted. No currently identified initial concept is assigned a Q-02.P2 review status by this revision. T-00 does not assign `DRAFT` to those already identified initial concepts. The earlier proposed names `declared`, `pending_review`, `recognized`, `rejected`, and `reversed` are not the approved Q-02.P2 catalog. Approved Q-02.P6 applies Q-02.P2, Q-02.P3, Q-02.P4, and Q-02.P5 also to later, non-initial contributions, without modifying those earlier decisions. Later contributions keep their own classification and are never recorded as initial capital.

---

### FundingTrail

Supporting record of money an owner made available to the household.

Responsibilities:

- Capture an owner-funded inflow or documented personal payment.
- Track original amount, remaining unapplied amount, and owner.
- Allow later eligible uses to consume the trail so capital is recognized once.

A transfer into the joint account can create a FundingTrail without creating capital. Capital recognition timing is Q-22 / CR-A/B/C.

---

### EqualizationPolicy

Versioned configuration for sizing Kevin’s additional eligible capital.

Responsibilities:

- Store policy type and parameters.
- Carry effective dates.
- Record the approved MVP policy: monthly net capital difference of 200.00 EUR in favor of Kevin.
- Apply EQ-8: `D_applied = min(D_target, P, remainingBalance)`; keep any unapplied remainder pending.
- Remain inactive in executable seed until remaining blockers (Q-02, funding) are resolved. Q-11 is resolved and closed documentarily. Closing Q-11 does not lift Q-02 or funding. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not by themselves authorize seed activation or posting.
- Recalculate the pending equalization balance each period; do not store 42 months as a duration.

Policy types: approved monthly net difference; catalog P1–P4 retained for possible future changes. See [equalization.md](equalization.md).

A policy never posts cash by itself.

---

### EqualizationEntry

Append-only explanation of equalization progress.

Responsibilities:

- Capture snapshots or events that explain changes in the internal equalization balance.
- Record recognition, eligible-capital postings, policy assessments, and notes.
- Never silently mutate historical equalization figures.
- Approved Q-11.P4: a `policy_assessment` period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Recording `residual_recipient` does not by itself choose who receives the residual cent. Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced and the cent stays pending with the remaining equalization balance. Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz, with Kevin as the first recipient; `residual_recipient` records who received the residual in each period. Approved Q-11.P7: equally close whole-cent attribution-pair ties are resolved with that same sequence; one residual consumes one turn. Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned under Q-11.P1 and Q-11.P2–P7; if assigning the last cent would invert equalization, the close is not forced and the cent remains pending; if no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Approved Q-11.P9: residuals of 50/50 capital splits follow an independent alternating sequence starting with Kevin; that sequence is independent of the expense sequence and of the Q-11.P6 / Q-11.P7 equalization sequence; Q-11.P9 is not used to modify EQ-8 or the 200.00 EUR monthly target. Approved Q-11.P10: HALF-UP is the general rounding mode. Historical period figures keep the amounts and rounding-policy version with which they were generated. This revision does not authorize Prisma models or migrations. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02 or funding.

Kinds:

| Kind | Purpose |
|------|---------|
| `initial_gap_declared` | Approved 8293.00 EUR starting difference from approved initial eligible capital |
| `recognition` | Declared → recognized changed the official basis |
| `eligible_capital_posted` | New eligible capital changed recognized totals |
| `policy_assessment` | Suggested Kevin contribution under an active policy; not cash |
| `manual_note` | Human explanation; money still posts through journal/capital paths |

Sign convention: `gapAfter = BeatrizRecognizedEligible − KevinRecognizedEligible`. Positive means Beatriz is ahead.

---

### Document

Supporting file evidence.

Responsibilities:

- Store metadata (filename, MIME, size, storage key, checksum, uploadedBy, uploadedAt).
- Link to Property, Transaction, CapitalContribution, Mortgage events, BankImport, FundingTrail, or EqualizationEntry.
- Never hold authoritative monetary totals.
- Approved Q-02.P5: for initial-capital concepts, a stored document may be used as evidence only when it allows reasonable verification of payment and identification of amount, date, concept, and payer or attributed owner. A document that only proves a payment obligation does not by itself prove payment. Document acceptance does not replace express approval by both owners and does not generate a journal entry. Storage constraints remain Q-17.

---

### BankImport

A batch import of bank movements from an external statement file.

Responsibilities:

- Track source, format, checksum/fingerprint, importedAt, importedBy.
- Own raw imported rows and resulting Transactions.
- Enforce duplicate detection (key TBD — Q-08).
- Preserve the original file reference via Document when stored.

---

### LedgerAccount / JournalEntry / JournalLine

Accounting core. See [accounting-journal.md](accounting-journal.md).

Responsibilities:

- Provide the balanced, immutable source from which cash, liability, expense, and recognized capital balances are reproduced.
- Link lines to splits for traceability.

---

### AuditLog

Append-only record of who changed what.

Responsibilities:

- Capture actor, timestamp, action, entity type, entity id, before/after payloads.
- Cover classification, recognition, rule supersession, reversals, and policy changes.
- Complement financial reversals: AuditLog explains *who*; reversals preserve *money history*.

---

## 2. Relationship diagram

```text
Property
  ├── has many PropertyOwner ── Owner
  ├── has many BankAccount
  │     ├── has many Transaction ── has many TransactionSplit
  │     └── has many BankImport ── has many BankImportRow
  ├── has many ExpenseCategory
  ├── has many AllocationRule
  ├── has many Mortgage
  │     ├── has many MortgageAmortization
  │     └── has many MortgageInstallment
  ├── has many CapitalContribution
  ├── has many FundingTrail
  ├── has many EqualizationPolicy
  ├── has many EqualizationEntry
  ├── has many Document ── DocumentLink
  ├── has many LedgerAccount
  ├── has many JournalEntry ── JournalLine
  └── has many AuditLog

TransactionSplit
  ├── optional ExpenseCategory
  ├── optional funding Owner
  ├── optional FundingTrail
  ├── optional CapitalContribution
  └── optional AllocationApplication rows

MortgageInstallment
  ├── optional MortgageAmortization
  └── optional settling Transaction(s)
```

---

## 3. Conceptual separation map

| User-facing question | Primary entities |
|----------------------|------------------|
| What is the joint account balance? | BankAccount + Transactions + journal |
| What did we spend on utilities, and how is it shared? | TransactionSplit + ExpenseCategory + AllocationRule + AllocationApplication |
| How much interest was paid? | Mortgage interest splits + EXP.mortgage_interest |
| How much mortgage principal remains? | Mortgage + posted principal reductions + journal liability |
| How much capital has Kevin contributed? | CapitalContribution in `recognized` status |
| How far are owners from equal capital? | Derived recognized eligible totals + EqualizationEntry snapshots |
| Who paid for this installment principal? | TransactionSplit.funding* and FundingTrail |
| What is each owner’s legal share? | PropertyOwner.legalSharePercent, currently unspecified |
| What file proves this contribution? | Document → CapitalContribution |

---

## 4. Non-relationships (explicit prohibitions)

1. `BankAccount` balance is not an Owner capital total.
2. Joint TransactionSplit funding does not default to 50/50 capital.
3. AllocationRule percentages are not CapitalContribution shares.
4. AllocationRule percentages are not legal ownership shares.
5. Reconciled Transactions are reversed, never deleted.
6. Historical AllocationRule rows are superseded by effective date, never overwritten.
7. Declared CapitalContributions are not auto-recognized.
8. Mortgage outstanding principal is not owner capital.
9. Equalization gap is not an expense settlement balance (Q-21).
10. Property valuation is not an approved equity balance (Q-16).
