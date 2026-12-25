# Accounting Journal

Status: **proposed**, with approved initial capital amounts, EQ-8, Q-11.P3 whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 last-cent inversion rule, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, Q-11.P10 HALF-UP as the general rounding mode, Q-02.P1 documentary evidence and approval of initial capital, Q-02.P2 catalog of review statuses, Q-02.P3 procedure when approval is withheld or refused, Q-02.P4 granularity of recognition journal entries, Q-02.P5 acceptance criteria for supporting documents, Q-02.P6 application of those rules to later, non-initial capital contributions, Q-02.P7 principles of the transition graph, T-00 creation of a capital concept, and T-59 permanence in `PENDING_APPROVAL` recorded on 2026-12-21. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, or capital recognition timing. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not close Q-02 and do not authorize posting of the currently identified initial amounts. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Dual approval does not by itself generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Later contributions keep their own classification and one recognition entry per later-contribution concept.

Related ADR: [ADR-0003](../../docs/architecture/decisions/ADR-0003-ledger-journal.md)

---

## 1. Purpose

Provide an auditable, balanced journal from which every financial balance is reproducible:

- Bank balances
- Mortgage outstanding principal
- Recognized capital per owner
- Expense totals by category
- Internal equalization figures (derived from recognized capital, with EqualizationEntry snapshots)

The journal is the financial source of truth. UI cards and report widgets are projections.

Allocation shares are persisted as AllocationApplication records. They are a reporting dimension of expenses, not a second cash ledger.

---

## 2. Model choice

**Decision proposal:** double-entry journal with:

- `JournalEntry` — header for one business event
- `JournalLine` — debit or credit line against a `LedgerAccount`

Every posted business event creates lines that balance: **Σ debits = Σ credits**.

Corrections never rewrite settled lines; they add reversing or adjusting entries.

Cash classification and capital recognition are separate journal events when capital is involved. This keeps bank reconciliation independent from capital decisions.

---

## 3. Chart of accounts (logical)

Account types: `asset`, `liability`, `equity`, `expense`, `income`, `control`.

### 3.1 Core accounts (MVP)

| Code | Name | Type | Role |
|------|------|------|------|
| `ASSET.BANK.{accountId}` | Bank cash | asset | One per BankAccount |
| `LIAB.MORTGAGE.{mortgageId}` | Mortgage principal outstanding | liability | Reduced by principal payments |
| `EQUITY.CAPITAL.{ownerId}` | Recognized eligible capital | equity/control | Increases only through recognition |
| `EQUITY.CAPITAL_CLEARING` | Capital recognition clearing | equity/control | Contra for capital recognition that is an attribution, not a new cash event |
| `EXP.{categoryKey}` | Expense category | expense | Household costs, including mortgage interest |
| `INCOME.{key}` | Income | income | Explicitly classified inflows |
| `CONTROL.FUNDING.{ownerId}` | Unapplied owner funding | control | Used if CR-C is approved; tracks trail remainder in journal terms |
| `CONTROL.CLEARING` | Suspense / uncategorized | control | Temporary until classification |
| `EQUITY.TRANSFERS` | Transfer clearing | equity/control | Ensures transfers do not hit P&L |
| `EQUITY.OPENING` | Opening clearing | equity/control | Opening balances only |

Exact code scheme can change. The **roles** must remain.

Property asset booking is deferred until Q-16 / Q-24. The journal must not invent a property valuation posting.

### 3.2 What the chart deliberately separates

| Balance | Primary account(s) |
|---------|-------------------|
| Joint bank cash | `ASSET.BANK.*` |
| Mortgage outstanding | `LIAB.MORTGAGE.*` |
| Kevin recognized eligible capital | `EQUITY.CAPITAL.kevin` |
| Beatriz recognized eligible capital | `EQUITY.CAPITAL.partner` |
| Mortgage interest paid | `EXP.mortgage_interest` |
| Utilities spent | `EXP.utilities` |
| Equalization gap (derived) | Difference of capital equity accounts |
| Legal ownership | Not a ledger balance |

---

## 4. Posting patterns

Amounts below use symbols where real bank figures are unknown.

### 4.1 Household expense paid from joint account

Transaction debit `100.00` EUR, category utilities, allocated 50/50.

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EXP.utilities` | 100.00 | |
| 2 | `ASSET.BANK.joint` | | 100.00 |

AllocationApplication: Kevin 50.00, Beatriz 50.00. If the amount is odd, approved Q-11.P9 assigns the residual cent with the independent 50/50 expense sequence, starting with Kevin.

No capital posting. Funding may be `joint_pool`. Ownership unchanged. Equalization unchanged.

### 4.2 Mortgage installment, joint cash, principal unattributed

Let interest = `I`, principal = `P`. Bank debit = `I + P`.

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EXP.mortgage_interest` | I | |
| 2 | `LIAB.MORTGAGE.main` | P | |
| 3 | `ASSET.BANK.joint` | | I+P |

Capital accounts unchanged. Interest is allocated 50/50. Principal reduces liability only.

### 4.3 Same installment, principal funded by Kevin — cash posting

Cash/liability/expense lines stay identical to 4.2. Capital is **not** created by the cash posting.

### 4.4 Capital recognition for Kevin-funded principal

Posted only after funding and recognition rules are satisfied. This is an attribution entry, not a second cash movement:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EQUITY.CAPITAL_CLEARING` | P | |
| 2 | `EQUITY.CAPITAL.kevin` | | P |

If the chosen model is CR-C, the same recognition also consumes FundingTrail remainder and may clear `CONTROL.FUNDING.kevin`.

**Blocked:** the exact combination of 4.4 with prior transfer-in postings depends on Q-22 / CR-A/B/C. Until that decision, capital recognition posting is specified as a gated event and must not be implemented as an automatic side effect of the mortgage debit.

### 4.5 Owner transfer into joint account

Kevin transfers `500.00` EUR into the joint account.

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `ASSET.BANK.joint` | 500.00 | |
| 2 | `EQUITY.TRANSFERS` | | 500.00 |

This increases bank cash. It does **not** automatically increase `EQUITY.CAPITAL.kevin`.

If CR-C is approved, a FundingTrail of 500.00 is opened for Kevin. Capital waits until an eligible use consumes that trail, or until the inflow is explicitly classified and recognized as capital.

### 4.6 Explicit recognized capital contribution with cash inflow

If an inflow is classified as capital and recognition is approved:

Cash:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `ASSET.BANK.joint` | A | |
| 2 | `EQUITY.TRANSFERS` or income/clearing per classification | | A |

Recognition:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EQUITY.CAPITAL_CLEARING` | A | |
| 2 | `EQUITY.CAPITAL.{owner}` | | A |

Whether this inflow is allowed to recognize capital immediately is CR-B vs CR-C and remains open. Double recognition of the same money on later principal payment is forbidden.

### 4.7 Recognized initial capital contribution (no in-app bank movement)

Approved Q-02.P4: recognition posts one recognition journal entry per initial-capital concept. Different concepts are not grouped into a single recognition entry. Owner totals remain arithmetic consequences of the posted concept entries.

When capital recognition accepts an initial concept amount `A` for an owner:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EQUITY.OPENING` | A | |
| 2 | `EQUITY.CAPITAL.{owner}` | | A |

Each entry keeps traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. After remaining Q-02 completion and posting of the currently identified concepts, the posted owner totals are Kevin 26407.00 and Beatriz 34700.00. Those totals are not themselves the posting grain. The currently identified amounts are not yet posted.

Plus CapitalContribution status → `recognized` and EqualizationEntry `recognition`. Approved Q-02.P2: for initial-capital concepts, `APPROVED` is distinct from `POSTED`; these recognition lines are generated only when the concept reaches `POSTED`. Approved Q-02.P3: a `REJECTED` concept cannot generate these lines or any other journal entry. Approved Q-02.P4: `POSTED` is reached only when the corresponding recognition entry for that concept exists; approval of a concept does not automatically generate the entry.

Approved eligible amounts must not post these lines until remaining Q-02 completion. Approved Q-02.P1: no recognition entry is generated before documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz. Eligibility does not imply accounting recognition. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate these lines; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Approved Q-02.P4: one recognition entry is posted per initial-capital concept; different concepts are not grouped into a single recognition entry; correction or substitution of one concept does not silently modify other concepts or their entries. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate these lines. Approved Q-02.P6 does not modify, recalculate, or reopen these already identified initial-capital concepts. The currently identified amounts are not yet posted. A declaration without documentary evidence must never be presented as documentary evidence.

Opening bank cash is taken from bank statements (Q-24), never from 26407.00 / 34700.00.

### 4.8 Mortgage opening liability

When the mortgage is brought onto the books:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `EQUITY.OPENING` | 252000.00 | |
| 2 | `LIAB.MORTGAGE.main` | | 252000.00 |

This records outstanding principal. It does not allocate that liability to owners and does not create owner capital.

### 4.9 Internal account transfer

Between two tracked bank accounts: debit destination bank, credit source bank. No expense, income, or capital lines.

### 4.10 Income inflow

Income is posted only after explicit classification:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `ASSET.BANK.joint` | A | |
| 2 | `INCOME.{key}` | | A |

Unclassified inflows stay in clearing or remain unposted to income/capital. Income is not capital.

### 4.11 Extraordinary principal repayment

Bank debit `R`, classified `extraordinary_principal`:

| Line | Account | Debit | Credit |
|------|---------|-------|--------|
| 1 | `LIAB.MORTGAGE.main` | R | |
| 2 | `ASSET.BANK.paying` | | R |

Capital recognition follows the same gated rules as installment principal. Future schedule regeneration follows EQ-M1.

---

## 5. Balance derivation

| Balance | Derivation |
|---------|------------|
| Bank balance | Sum of journal lines on `ASSET.BANK.{id}` |
| Mortgage outstanding | Opening liability − posted principal reductions ± adjustments |
| Recognized eligible capital (owner) | Balance of `EQUITY.CAPITAL.{ownerId}` |
| Equalization gap | Beatriz capital − Kevin capital |
| Expenses in period | Sum of `EXP.*` lines in period |
| Owner expense share | Sum of AllocationApplication rows for that owner and period |
| Legal ownership | PropertyOwner.legalSharePercent or unspecified |

Every report total must be recomputable from journal lines, AllocationApplication rows, and effective-dated rules.

---

## 6. Linkage to domain entities

| Domain event | JournalEntry source type |
|--------------|--------------------------|
| Transaction posted | `transaction_post` |
| Transaction reversed | `transaction_reversal` |
| Capital recognized | `capital_recognition` |
| Capital reversed | `capital_reversal` |
| Extraordinary repayment posted | `extraordinary_repayment` |
| Opening balances | `opening_balance` |
| Manual adjusting entry | `manual_adjustment` (requires audit reason) |
| Funding trail opened/consumed | `funding_trail` (if CR-C approved) |

`JournalEntry.sourceId` points to Transaction, CapitalContribution, FundingTrail, or Mortgage event.

---

## 7. Invariants

1. Every JournalEntry balances in EUR cents. Approved Q-11.P3: official accounting records exclusively whole-cent amounts; fractional-cent postings are not allowed. Approved Q-11.P10: HALF-UP converts Decimal monetary results into those whole-cent amounts; exact ties round away from zero.
2. No journal line uses floating-point. Internal monetary calculations use exact Decimal arithmetic (approved Q-11.P3). Intermediate calculations are not rounded before the accountable-cent boundary (approved Q-11.P10).
3. Settled lines are immutable.
4. Transfers never post to expense or income accounts.
5. Capital equity accounts change only through explicit capital recognition or reversal.
6. Bank cash accounts change only when a real bank movement or opening cash balance posts.
7. Mortgage liability changes only through opening, principal posting, extraordinary repayment, or correction.
8. Expense allocation never creates bank cash or capital.
9. Ownership percentages are never posted as journal money.
10. Approved initial eligible capital never posts `EQUITY.CAPITAL.*` until remaining Q-02 recognition posting. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and both owners’ approvals before any recognition entry. Approved Q-02.P2: dual approval does not automatically generate a recognition entry; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified amounts are already posted. Approved Q-02.P6: later, non-initial capital contributions also do not post until the extended recognition procedure is complete and the corresponding recognition entry exists.
11. Mortgage interest never posts to `EQUITY.CAPITAL.*`.
12. Monthly amortized capital `P` attributed to Kevin and Beatriz must sum to `P`.
13. A capital attribution must not be negative.
14. Equalization attribution must not invert the remaining gap by overcompensation.
15. Applied equalization differential uses `D_applied = min(D_target, P, G)`. Kevin receives `(P + D_applied) / 2` and Beatriz `(P − D_applied) / 2`. Interest never enters this split.
16. An unapplied equalization remainder stays pending for later periods and must remain reproducible from the recorded period assessments.
17. Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Historical period figures stay attached to the stored rounding-policy version. No Prisma model or migration is implied by this revision.
18. Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Pending 0.01 EUR differentials are approved separately as Q-11.P8. No Prisma model or migration is implied by this revision.
19. Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. `residual_recipient` records who received the residual in each period. Equally close ties are approved separately as Q-11.P7. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. The Q-11.P9 sequences are independent of this equalization alternation. No Prisma model or migration is implied by this revision.
20. Approved Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual-cent assignment belong to the same accounting event. One residual consumes a single alternation turn. Periods without a residual do not consume or modify the turn. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. The Q-11.P9 sequences are independent of this equalization alternation. No Prisma model or migration is implied by this revision.
21. Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Residuals in 50/50 splits are approved separately as Q-11.P9. No Prisma model or migration is implied by this revision.
22. Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. The first residual of a 50/50 capital split goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. The first residual of a 50/50 expense split goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. These rules are not used to modify EQ-8 or the 200.00 EUR monthly target. No Prisma model or migration is implied by this revision.
23. Approved Q-11.P10: HALF-UP is the general monetary rounding mode. Exact ties round away from zero. Q-11.P1–P8 prevail over HALF-UP for equalization attributions; Kevin’s and Beatriz’s capital attributions are not independently rounded. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Historical journal amounts keep the rounding policy with which they were generated. Fractional-cent postings are not allowed. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, or capital recognition timing. No Prisma model or migration is implied by this revision.
24. Approved Q-02.P1: every initial-capital concept requires express approval by Kevin and Beatriz. Eligibility does not imply accounting recognition. No recognition journal entry is generated before documentary evidence or an identified exceptional declaration and both approvals. Traceability retains concept, amount, attributed owner, payment date, evidence type, document reference when present, declaration when applicable, review status, and identity and date of each approval. Q-02 remains open. The currently identified initial amounts are not posted. No Prisma model or migration is implied by this revision.
25. Approved Q-02.P2: allowed review statuses are `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`. `APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate a recognition journal entry. `POSTED` is reached only when the corresponding recognition entry has been generated. Later corrections preserve history. Previous approvals, declarations, evidence, and decisions are never silently overwritten. Substituted concepts keep their traceability and a reference to the replacing version. Q-02.P1 stays unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No Prisma model or migration is implied by this revision.
26. Approved Q-02.P3: if neither owner has yet approved the concept and no partial approval exists, the concept remains in `PENDING_APPROVAL`. When one owner approves and the other has not yet pronounced, the concept moves to `PARTIALLY_APPROVED`. If either owner rejects the concept, it moves to `REJECTED` and the rejection records the owner, date, and reason. A `REJECTED` concept cannot generate any journal entry. Reprocessing requires a new corrected version that keeps a reference to the previous concept and its complete history and again undergoes Q-02.P1 and Q-02.P2. Previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred. Q-02.P1 and Q-02.P2 stay unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. No Prisma model or migration is implied by this revision.
27. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Each initial concept that satisfies Q-02.P1, Q-02.P2, and Q-02.P3 and obtains express approval by both owners may generate its own recognition entry. Each entry keeps traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Different concepts are not grouped into a single recognition entry. Correction or substitution of one concept does not silently modify other concepts or their entries. Approval of a concept does not automatically generate an entry. `APPROVED` and `POSTED` remain distinct. `POSTED` is reached only when the corresponding recognition entry exists. Q-02.P1, Q-02.P2, and Q-02.P3 stay unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. No Prisma model or migration is implied by this revision.
28. Approved Q-02.P5: the catalog of documents that may prove initial-capital payments is expanded. In addition to the documents already contemplated in Q-02.P1, possible evidence includes clearly identified bank-statement charges, card-payment receipts, beneficiary certificates, signed contracts and documents that together with the corresponding documentation allow verification that the payment was made, and other verifiable documents that identify amount, date, concept, and payer. The document must allow reasonable verification of payment and identification of amount, date, concept, and payer or attributed owner. A payment-obligation document does not by itself prove payment. Incomplete, ambiguous, or contradictory documents require additional review. Unlisted documents may be accepted through review and approval by both owners. A screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically sufficient documentary evidence. When no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence. Traceability retains document reference, type, amount, date, concept, attributed payer, and review result. Documentary acceptance does not replace express approval by both owners and does not automatically generate an accounting journal entry. Q-02.P1, Q-02.P2, Q-02.P3, and Q-02.P4 stay unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. No Prisma model or migration is implied by this revision.
29. Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions. Recognition of a later contribution uses one journal entry per later-contribution concept. Later contributions keep their own classification and are never recorded as initial capital. Each later contribution keeps its real date. Approval of a later contribution does not automatically generate a recognition entry. `APPROVED` and `POSTED` remain distinct. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Q-02.P1 through Q-02.P5 stay unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No Prisma model or migration is implied by this revision.
30. Approved Q-02.P7: the lifecycle of capital concepts must have an explicit, justified, and audited transition graph among the Q-02.P2 states. No transition may generate a journal entry merely because the concept reaches `APPROVED`. `POSTED` requires the corresponding recognition entry. Candidate transitions are not approved by this principle. Q-02.P1 through Q-02.P6 stay unmodified. Q-02 remains open. The currently identified initial amounts are not posted. No Prisma model or migration is implied by this revision.
31. Approved T-00: every new capital concept is born in `DRAFT`. Creation identifies nature and attributed owner, is recorded in history, and does not generate accounting recognition or a journal entry. The concept must follow Q-02.P1 through Q-02.P6. T-00 does not assign `DRAFT` to any currently identified initial concept. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Q-02 remains open. No Prisma model or migration is implied by this revision.
32. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Mere passage of time does not change status, create a new version, or generate a journal entry. Later approvals and rejections require explicit and audited actions. T-59 is a permanence rule, not a transition between distinct states. Q-02 remains open. The currently identified initial amounts are not posted. No Prisma model or migration is implied by this revision.
