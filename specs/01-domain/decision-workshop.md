# Financial Domain Decision Workshop

Status: **workshop record** — approved decisions and remaining questions  
Date: 2026-12-21  
Revision: 2026-12-21 — initial eligible capital, amounts, the 200.00 EUR monthly net capital-difference policy, EQ-8, Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, Q-11.P10, Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 confirmed by both owners. Q-11 is resolved and closed documentarily. Q-02 remains open. T-01 through T-58 remain PENDIENTE.  
Scope: approved workshop outcomes and unresolved questions that affect Home Finance calculations, schema, or operations

This document records confirmed owner decisions from the financial workshop and keeps unanswered questions open. Eligibility of every listed initial concept, the definitive amounts, the 200.00 EUR monthly equalization difference, EQ-8, Q-11.P1 accounting priorities, Q-11.P2 joint determination of capital attributions, Q-11.P3 Decimal calculations with whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 conservation of a last cent that would invert equalization, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, Q-11.P10 HALF-UP as the general monetary rounding mode, Q-02.P1 documentary evidence and approval of initial capital, Q-02.P2 catalog of review statuses, Q-02.P3 procedure when approval is withheld or refused, Q-02.P4 granularity of recognition journal entries, Q-02.P5 acceptance criteria for supporting documents, Q-02.P6 application of those rules to later, non-initial capital contributions, Q-02.P7 principles of the transition graph, T-00 creation of a capital concept, and T-59 permanence in `PENDING_APPROVAL` are approved. Q-11 is resolved and closed documentarily. Q-02 is not closed. Journal posting of currently identified initial amounts, remaining Q-02 questions, remaining candidate transitions T-01 through T-58, funding, new Beatriz capital, extraordinary repayments, legal shares, equity, and future policy changes remain pending. Closing Q-11 does not resolve those external blockers. Approval of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 does not post the currently identified initial amounts. Dual approval does not by itself generate a recognition journal entry. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition journal entry. Approval of a later contribution also does not automatically generate a recognition journal entry. Q-02.P6 expands the application of Q-02.P1 through Q-02.P5 to later, non-initial capital contributions and does not modify, recalculate, or reopen already identified initial-capital concepts. Q-02.P7 requires an explicit, justified, and audited transition graph among the Q-02.P2 states and does not itself approve the candidate transitions. T-00 and T-59 are approved separately and do not approve T-01 through T-58. No currently identified initial concept is assigned a review status by this revision. T-00 does not assign `DRAFT` to those already identified initial concepts. Recommendations below that are not marked approved remain analysis only.

Related reading:

- [unresolved-decisions.md](unresolved-decisions.md)
- [equalization.md](equalization.md)
- [capital-attribution.md](capital-attribution.md)
- [mortgage-calculations.md](mortgage-calculations.md)
- [rounding-policy-workshop.md](rounding-policy-workshop.md)
- [docs/open-questions.md](../../docs/open-questions.md)

---

## How to use this workshop

1. Read **Confirmed facts**, then **Assumptions**, then **Proposals**.
2. Resolve calculation and schema decisions before UX or operations.
3. Record each choice in the domain specifications after both owners agree.
4. A recommendation below is analysis only unless this revision marks it approved.

Approved workshop outcomes must be reflected in the domain specifications. Remaining unapproved options stay unselected. No application code is implied by this record.

---

## Confirmed facts, assumptions, and proposals

### Confirmed facts

Taken from product vision, constitution, financial domain rules, and the 2026-12-21 owner confirmation of initial eligible capital and the equalization policy. These are inputs and approved workshop outcomes, not remaining workshop choices.

| Fact | Value / rule |
|------|----------------|
| Users | Kevin and Beatriz, two co-owners. Login identity mapping remains Q-13 |
| Purchase price | 280000.00 EUR (declared) |
| Valuation | 315000.00 EUR (declared) |
| Mortgage | 252000.00 EUR, 2.05% fixed, 360 months, start 2026-10-16 (declared) |
| Kevin approved initial eligible capital | 26407.00 EUR |
| Beatriz approved initial eligible capital | 34700.00 EUR |
| Combined approved initial eligible capital | 61107.00 EUR |
| Approved starting difference | 8293.00 EUR in favor of Beatriz (`34700.00 − 26407.00`) |
| Amount, composition, and eligibility | Confirmed by both owners; every listed concept is eligible initial capital. These amounts are not property equity or legal ownership shares. Journal posting remains gated on remaining Q-02 completion. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration, plus express approval by Kevin and Beatriz, before any recognition entry. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 expands the catalog of supporting documents for initial-capital payments and records the acceptance criteria. Approved Q-02.P6 applies the rules of Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions, without modifying those earlier decisions. Approved Q-02.P7 requires an explicit, justified, and audited transition graph among the Q-02.P2 states and does not itself approve the candidate transitions. Approved T-00: every new capital concept is born in `DRAFT`; creation identifies nature and attributed owner, is recorded in history, and does not generate accounting recognition or a journal entry. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`; mere passage of time does not change status, create a new version, or generate a journal entry. Remaining candidate transitions T-01 through T-58 remain PENDIENTE. APPROVED and POSTED are distinct. Dual approval does not automatically generate a recognition entry. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. A document that only proves a payment obligation does not by itself prove that the payment was made. A REJECTED concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Later contributions keep their own classification and are never recorded as initial capital. Eligibility does not itself recognize the concept |
| Purchase-price cash inside those totals | Arras 20000.00 + unfinanced down payment 8000.00 = 28000.00 |
| Other confirmed payments inside those totals | 33107.00 EUR of expenses and payments, distinct from the 28000.00 purchase-price cash; eligible as initial capital for this approved schedule |
| Capital eligibility of confirmed concepts | Approved: every listed concept is eligible initial capital |
| Default expense allocation | 50/50 for mortgage interest, shared mortgage expenses, community, IBI, home insurance, utilities, maintenance |
| Allocation rules | Configurable by category and effective date; historical rules are not overwritten |
| Equalization objective | Equalize accumulated recognized capital of both owners |
| Approved MVP equalization policy | Monthly net capital-contribution difference of 200.00 EUR in favor of Kevin. EQ-8 limits the applied differential to `min(D_target, P, G)`. Q-11.P1 accounting priorities and Q-11.P2 joint determination of capital attributions are approved for rounding conflicts. Q-11.P3 Decimal calculations and whole-cent official accounting are approved. Q-11.P4 period traceability is approved. Q-11.P5 last-cent inversion rule is approved. Q-11.P6 alternating residual-cent assignment is approved, with Kevin as the first recipient. Q-11.P7 equally close cent-pair tie resolution is approved, using the Q-11.P6 sequence, with one residual consuming one turn. Q-11.P8 treatment of pending 0.01 EUR differentials is approved: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending; a 0.01 EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures. Q-11.P9 residuals in 50/50 splits are approved: independent alternating sequences for 50/50 capital residuals and 50/50 expense residuals, each starting with Kevin, each with an independent counter that advances only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P10 HALF-UP is approved as the general monetary rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Q-11 is resolved and closed documentarily |
| Eligible capital | Listed initial concepts; owner-funded mortgage principal; owner-funded extraordinary principal; other contributions explicitly approved for inclusion |
| Ineligible amounts | Mortgage interest always. Later ordinary taxes, community fees, utilities, insurance, and ordinary maintenance remain ineligible. The initial-schedule approval does not change those ordinary rules |
| Funding | Must be explicit; must not be inferred from the joint account |
| Joint payment | Must not be attributed 50/50 as capital automatically |
| Money | Approved Q-11.P3: internal monetary calculations use exact Decimal arithmetic; official accounting records exclusively whole-cent amounts; fractional-cent postings are not allowed. Approved Q-11.P10: HALF-UP is the general rounding mode; exact ties round away from zero; intermediate calculations keep exact Decimal arithmetic with no premature rounding. No floating-point. Every posted event balances; balances reproducible from ledger entries. Q-11 is resolved and closed documentarily |
| Corrections | Reconciled transactions are never deleted |
| Layers | Bank balance, expenses, contributions, mortgage principal, property equity, and equalization stay distinct |

Confirmed line-item composition, by owner and concept:

| Owner | Concept | Amount (EUR) | Eligibility | Economic group |
|-------|---------|--------------|-------------|----------------|
| Kevin | Arras | 20000.00 | Eligible initial capital | Purchase-price cash |
| Kevin | Tasación | 707.00 | Eligible initial capital | Other payment / expense |
| Kevin | Bróker hipotecario | 3000.00 | Eligible initial capital | Other payment / expense |
| Kevin | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| **Kevin total** | | **26407.00** | | |
| Beatriz | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| Beatriz | G.N.R. | 2500.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Entrada no financiada | 8000.00 | Eligible initial capital | Purchase-price cash |
| Beatriz | ITP | 19600.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Seguros del primer año | 1900.00 | Eligible initial capital | Other payment / expense |
| **Beatriz total** | | **34700.00** | | |
| **Combined total** | | **61107.00** | | |

```text
26407.00 + 34700.00 = 61107.00
34700.00 − 26407.00 = 8293.00
20000.00 + 8000.00 = 28000.00 purchase-price cash
280000.00 − 252000.00 = 28000.00
61107.00 − 28000.00 = 33107.00 other payments and expenses
```

The 28000.00 purchase-price cash equals the unfinanced portion of the declared purchase price. The remaining 33107.00 is identified by concept. Both groups are approved eligible initial capital. Traceability by owner and concept is retained. Journal posting of recognized capital remains gated on remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean these currently identified amounts are already posted. Q-02.P6 does not modify, recalculate, or reopen these already identified initial-capital concepts. T-00 does not assign `DRAFT` to these already identified initial concepts. No currently identified concept is recorded as APPROVED or POSTED. No currently identified initial concept is assigned a review status by this revision.

### Assumptions currently used by the proposed domain model

These are working assumptions. They are not owner agreements.

| ID | Assumption |
|----|------------|
| A-01 | MVP covers one property and two owners |
| A-02 | At least the joint household account is tracked |
| A-03 | EUR with 2 decimal places is sufficient for MVP |
| A-04 | Single-property allocation-rule scope is enough for MVP |
| A-05 | Cash posting can complete while capital attribution is still pending |
| A-06 | Approved initial eligible capital is not posted to journal equity until remaining Q-02 completion. Approved Q-02.P1 requires evidence or an identified declaration and both owners’ approvals before any recognition entry. Approved Q-02.P2: APPROVED does not itself post; POSTED is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a REJECTED concept is blocked for accounting recognition and cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not itself post and does not replace express approval by both owners. Approved Q-02.P6 applies Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions, without modifying those earlier decisions and without posting any amount. Approved Q-02.P7 requires an explicit transition graph and does not itself approve the candidate transitions. Approved T-00 records that a newly created capital concept is born in `DRAFT` and that creation does not generate a journal entry. Approved T-59 records permanence in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists, and that mere passage of time does not change status, create a version, or generate a journal entry. Remaining candidate transitions T-01 through T-58 remain PENDIENTE. T-00 does not assign `DRAFT` to the currently identified initial concepts. The currently identified amounts are not yet posted |

### Proposals currently sitting in unapproved specs

These are design proposals, not confirmed facts and not selected options.

| ID | Proposal |
|----|----------|
| P-01 | Double-entry journal as the accounting core |
| P-02 | Funding modes `unattributed` / `joint_pool` / `owner` / `external` |
| P-03 | Separate cash posting from capital recognition |
| P-04 | FundingTrail as a way to recognize each euro of capital once |
| P-05 | French amortization and monthly rate = annual/12, pending contract confirmation |
| P-06 | Compute interest as `principal × annualRate / 12` without pre-rounding the monthly rate, pending Q-09. Approved Q-11.P10 converts the Decimal interest result to cents with HALF-UP |
| P-07 | Policy suggestions never post without confirmation |
| P-08 | Legal ownership stored as unspecified until an agreement is recorded |

---

## Priority

Resolve in this order. Later groups still need answers, but they should not drive the first schema and calculation choices.

| Priority | Meaning |
|----------|---------|
| **C1** | Changes financial calculations or persisted money meaning |
| **C2** | Changes database model, posting recipe, or historical reproducibility |
| **C3** | Changes feature behavior after the money model is stable |
| **C4** | Security, identity, documents, backup, reports |

| Group | Highest priority inside the group |
|-------|-----------------------------------|
| Initial contributions and reconciliation | C1 — official starting capital and gap approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; Q-02 posting, remaining candidate transitions T-01 through T-58, and remaining Q-02 questions still open |
| Capital equalization | C1 — 200.00 EUR monthly difference, EQ-8, and Q-11 approved; remaining funding questions open |
| Mortgage and amortization | C1 — interest, principal, schedule, rounding |
| Bank accounts and transactions | C2 — which cash is in the ledger; funding evidence |
| Expense allocation and settlements | C1/C2 — rounding residuals, dates, optional settlement ledger |
| Ownership and legal structure | C1 — whether “equal” includes legal share; equity formula |
| Security and operations | C4 — audit identity, storage, backup, reports |

---

## 1. Capital equalization

Confirmed for this group: the objective is equal **recognized** capital; only eligible capital counts; the 8293.00 EUR figure is the approved starting difference; the MVP mechanism is a monthly net capital difference of 200.00 EUR in favor of Kevin.

### Q-01 / EQ-1 — MVP equalization contribution mechanism

**Status:** approved on 2026-12-21

**Approved decision:** monthly net capital-contribution difference of **200.00 EUR in favor of Kevin**.

Meaning:

- The ordinary pending target is that Kevin’s capital attribution exceeds Beatriz’s by a net 200.00 EUR.
- This does **not** mean Kevin adds 200.00 EUR and Beatriz reduces another 200.00 EUR.
- When `P` and the pending equalization balance allow it, the applied difference is 200.00 EUR.
- Mortgage interest is excluded.
- The policy attributes amortized capital only. It does not change the total installment.

The ordinary pending target is 200.00 EUR. EQ-8 limits the applied differential; see the approved EQ-8 decision below. When `D_applied = 200.00`:

```text
Kevin   = (P + 200.00) / 2
Beatriz = (P − 200.00) / 2
```

Duration estimate: `8293.00 / 200.00 = 41.465`. Baseline path: 41 months at 200.00, then 93.00 remaining, then a final differential of 93.00. The system recalculates the pending balance each period and does not store 42 months as a fixed duration.

**Still pending under this mechanism:** funding from joint or personal accounts; EQ-5/EQ-6 new Beatriz capital; extraordinary-repayment interaction; EQ-7 posting; future policy changes. Q-11.P1 through Q-11.P10 are approved. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve those remaining operational blockers.

**Financial consequences:** Monthly capital attribution changes by the applied net difference. Interest, expense 50/50, installment total, and legal ownership stay unchanged.

**Dependencies still open:** remaining Q-02 posting, Q-22/Q-23, EQ-3 funding mapping, EQ-5, EQ-7, Q-09 for real `P`. Q-11 is closed documentarily and is no longer a remaining Q-11 rounding blocker. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02. T-01 through T-58 remain PENDIENTE.

---

### EQ-8 — Monthly amortized capital below the pending target differential

**Priority:** C1

**Status:** approved on 2026-12-21

**Approved decision:** the ordinary target differential remains 200.00 EUR monthly in favor of Kevin. The applied differential never exceeds the principal actually amortized in the period, and never exceeds the pending equalization balance.

```text
D_applied = min(D_target, P)
D_applied = min(D_target, P, G)
Kevin     = (P + D_applied) / 2
Beatriz   = (P − D_applied) / 2
```

`D_target` starts at 200.00 EUR. If `P` is at least `D_target` and `G` allows it, the full target is applied. If `P` is below `D_target`, the maximum differential allowed by `P` is applied. The unapplied remainder stays pending for later periods. In the final period, `D_applied` is also limited to the actual pending equalization balance. Interest is excluded. Q-11.P1 accounting priorities, Q-11.P2 joint determination of capital attributions, Q-11.P3 Decimal calculations with whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 last-cent inversion rule, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, and Q-11.P10 HALF-UP as the general rounding mode are now approved. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 and Q-11.P10 do not modify EQ-8 or the 200.00 EUR monthly target. Q-11 is resolved and closed documentarily.

Neither owner receives a negative attribution. The attributions sum to `P`. Kevin’s attribution is equal to or greater than Beatriz’s.

The previous requirement that `P ≥ 200.00` is withdrawn.

**Dependencies still open:** Q-09 (real `P`). Funding and recognition timing remain separate pending questions. EQ-8 itself is unchanged. Q-11 is closed documentarily.

---

### EQ-3 — Cash-funded principal versus the approved monthly attribution

**Priority:** C1

**Status:** still open

**Why it matters:** The approved policy attributes amortized capital `P` with a 200.00 EUR net difference. Cash may leave a joint or personal account. The system must not infer the capital funder from the paying account, and must not double-count transfer-in and principal. The 200.00 EUR approval does not decide this funding mapping.

**Available options:**

| Option | Meaning |
|--------|---------|
| EQ-3a | Owner-funded principal counts toward the policy amount for that month |
| EQ-3b | Policy amount is always additive to any owner-funded principal |
| EQ-3c | Principal funding and policy contributions are tracked separately; satisfaction rules are defined per policy type |
| EQ-3d | No automatic policy; only recorded eligible capital changes the gap (compatible with P3) |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| EQ-3a | Avoids asking Kevin for principal plus the same catch-up twice | A month with large principal funding may satisfy the policy without extra cash |
| EQ-3b | Policy progress is independent of who funded the installment | Can overstate the expected monthly burden |
| EQ-3c | Precise per policy | More specification and tests |
| EQ-3d | No satisfaction math | No automatic “policy met” status |

**Recommended option, if justified:** No selection. Q-01 is now the 200.00 EUR attribution formula. EQ-3 remains a funding and recognition question, not a second sizing formula.

**Financial consequences:** Changes remaining expected contribution, not the journal posting of principal itself. Recognized capital still increases only when recognition rules are met.

**Dependencies:** Q-01 (approved formula), Q-22, CA-2, Q-09 if principal amounts are used.

The older EQ-3a/b/c options were written for a still-unapproved separate policy amount. They remain unselected. The remaining EQ-3 question is how explicit cash funding maps onto the approved attribution of `P`.

---

### EQ-5 — Beatriz-funded principal while equalization is active

**Priority:** C1

**Status:** still open. Approval of the 200.00 EUR monthly difference does not decide this.

**Why it matters:** Eligible Beatriz principal increases Beatriz recognized capital and can widen the gap. The target must say whether that widening is accepted.

**Available options:**

| Option | Meaning |
|--------|---------|
| EQ-5a | Target remains equal recognized capital; gap may widen; Kevin catch-up continues from the new gap |
| EQ-5b | Beatriz principal during catch-up is recognized as capital but excluded from the equalization gap by an approved exception |
| EQ-5c | Beatriz principal during catch-up requires explicit owner approval before recognition |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| EQ-5a | Matches “equal recognized capital”; both owners’ eligible capital stays visible | Gap and P4 suggestions can increase |
| EQ-5b | Protects a catch-up timetable | Breaks equality of recognized capital unless a second balance is introduced |
| EQ-5c | Keeps control | Can delay legitimate Beatriz capital |

**Recommended option, if justified:** Workshop analysis only: EQ-5a stays closest to the confirmed objective. This is not a selection.

**Financial consequences:** EQ-5a: Beatriz +R recognized capital widens gap by R. EQ-5b: recognized capital and equalization diverge, which needs a new labeled balance. EQ-5c: gap unchanged until approval.

**Dependencies:** Q-01, Q-04, EQ-6, Q-22.

---

### EQ-6 — Recognizing Beatriz capital during Kevin catch-up

**Priority:** C3, with C1 effect if recognition is blocked

**Why it matters:** Blocking recognition changes official capital totals. Allowing it can widen the gap. This is a workflow rule with money consequences.

**Available options:**

| Option | Meaning |
|--------|---------|
| EQ-6a | Always allow recognition of valid Beatriz eligible capital |
| EQ-6b | Require both owners to approve Beatriz recognition while catch-up is active |
| EQ-6c | Block Beatriz recognition until the gap is zero |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| EQ-6a | Capital records stay truthful | Gap may widen |
| EQ-6b | Shared control | Recognition can stall |
| EQ-6c | Catch-up path stays one-directional | Understates Beatriz capital while cash/principal may already have moved |

**Recommended option, if justified:** Workshop analysis only: EQ-6a or EQ-6b preserve truthful capital; EQ-6c hides recognized facts. Not a selection.

**Financial consequences:** Official recognized totals and gap. Bank and mortgage liability are unaffected.

**Dependencies:** EQ-5, Q-02, Q-15.

---

### EQ-7 — Policy suggestion posting

**Priority:** C2

**Why it matters:** A suggestion is not cash and not capital. Auto-posting would create money records without an explicit owner act.

**Available options:**

| Option | Meaning |
|--------|---------|
| EQ-7a | Suggestions never post; owners record contributions manually |
| EQ-7b | Suggestion may post only after explicit confirmation of amount, funding, and recognition |
| EQ-7c | Suggestion posts automatically when the policy period opens |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| EQ-7a | Strongest control | More manual work |
| EQ-7b | Faster recording with an audit gate | Confirmation UX required |
| EQ-7c | Least clicks | Can invent cash/capital; conflicts with explicit funding |

**Recommended option, if justified:** Workshop analysis only: EQ-7a or EQ-7b. EQ-7c is incompatible with explicit funding and audit. Not a selection.

**Financial consequences:** EQ-7c could create capital without a matching bank or funding trail. EQ-7a/EQ-7b change balances only after a real recognition event.

**Dependencies:** Q-01, Q-15, Q-22.

---

### Q-22 — Capital recognition timing model

**Priority:** C1 / C2

**Why it matters:** Owner money often moves twice: transfer into the joint account, then mortgage principal payment. Recognizing both events counts the same euro twice. Recognizing neither leaves eligible capital invisible.

**Available options:**

| Option | Meaning |
|--------|---------|
| CR-A | Recognize capital when an eligible use posts with owner funding |
| CR-B | Recognize capital when owner cash is classified as capital on inflow |
| CR-C | Open a funding trail on owner funding; recognize capital once when an eligible use consumes the trail |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| CR-A | Matches “principal actually funded by an owner” | Capital can be credited without a matching prior cash trail |
| CR-B | Capital follows owner cash entering the household | Later principal must be forbidden from recognizing the same money again; extra approved capital uses need a second rule |
| CR-C | Cash, unapplied funding, and recognized capital stay separate; double-counting is detectable | Requires transfer matching and remaining-amount controls |

**Recommended option, if justified:** Workshop analysis only: CR-C is the strongest audit model. This is not a selection.

**Financial consequences:** Changes when `EQUITY.CAPITAL.*` moves, when the official gap changes, and whether FundingTrail tables are required. Bank cash is independent in all three models.

**Dependencies:** Q-07, Q-23, CA-2, Q-06, Q-27.

---

### Q-23 / CA-3 — Funding trail required before capital credit

**Priority:** C1 / C2

**Why it matters:** Joint-account principal can be declared as owner-funded without a matching transfer. The system must decide whether declaration is enough.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-23a | Trail or equivalent cash evidence required before capital credit |
| Q-23b | Explicit owner declaration is enough; trail optional |
| Q-23c | Trail required for joint-account payments; declaration allowed for documented payments outside tracked accounts |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-23a | Strong evidence; remainder cannot be over-consumed | More matching work; unmatched principal stays unattributed |
| Q-23b | Faster attribution | Weaker proof; easier to mis-attribute joint cash |
| Q-23c | Fits mixed payment channels | Two evidence standards to explain and test |

**Recommended option, if justified:** Workshop analysis only: Q-23a if CR-C is chosen; Q-23c if some payments occur outside tracked accounts. Not a selection.

**Financial consequences:** Unattributed principal reduces mortgage liability and leaves capital unchanged. A required trail delays gap reduction until evidence is linked.

**Dependencies:** Q-22, Q-06, Q-07, Q-27.

---

### CA-2 — Auto-recognize owner-funded installment principal

**Priority:** C1 / C2

**Why it matters:** Auto-recognition changes capital and the gap at payment posting. A separate recognition step keeps cash reconciliation independent from capital acceptance.

**Available options:**

| Option | Meaning |
|--------|---------|
| CA-2a | On post with owner funding, create and recognize CapitalContribution automatically |
| CA-2b | On post with owner funding, create a draft/`pending_review` contribution; recognition is a separate act |
| CA-2c | No contribution row until an owner starts recognition |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| CA-2a | Gap updates immediately after funded principal | Recognition becomes a side effect of posting; harder to hold disputed funding |
| CA-2b | Cash can reconcile while capital waits | Extra step each month |
| CA-2c | Minimal automation | Easy to forget recognition; gap lags reality |

**Recommended option, if justified:** Workshop analysis only: CA-2b keeps cash and capital as separate events. Initial acquisition contributions remain recognition-gated in every option. Not a selection.

**Financial consequences:** CA-2a moves recognized capital and the gap in the same posting transaction as the mortgage debit. CA-2b/CA-2c leave the recognized gap unchanged until recognition.

**Dependencies:** Q-22, Q-23, Q-15, EQ-7.

---

### EQ-2 — Full recognition of confirmed initials versus line-item eligibility

**Status:** approved on 2026-12-21 as EQ-2a / full eligibility of every listed concept

**Approved decision:** every listed initial concept is eligible initial capital. After remaining Q-02 completion and posting, recognized capitals are Kevin 26407.00 and Beatriz 34700.00, and the official starting gap is 8293.00.

Eligibility is no longer pending. Approved Q-02.P1 records the documentary-evidence and dual-approval procedure. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the expanded supporting-document catalog and the acceptance criteria for initial-capital payments. Approved Q-02.P6 applies the rules of Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions, without modifying those earlier decisions. Approved Q-02.P7 requires an explicit transition graph among the Q-02.P2 states and does not itself approve the candidate transitions. Approved T-00 records creation of a new capital concept in `DRAFT` without accounting recognition. Approved T-59 records permanence in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists. Remaining candidate transitions T-01 through T-58 remain PENDIENTE. Q-02 remains open. Approval of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 does not mean these amounts are already posted. T-00 does not assign `DRAFT` to these already identified initial concepts.

**Financial consequences:** Official starting capitals and gap are known. They are not legal ownership or property equity.

**Dependencies still open:** remaining Q-02 posting. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02. T-01 through T-58 remain PENDIENTE.

---

## 2. Initial contributions and reconciliation

Confirmed: both owners confirmed the amounts, the line-item composition, and eligibility of every listed concept. Kevin 26407.00; Beatriz 34700.00; combined 61107.00; difference 8293.00 in favor of Beatriz. Purchase-price cash is 28000.00 (arras 20000.00 + unfinanced down payment 8000.00). Other payments and expenses are 33107.00. These amounts are approved eligible initial capital. They are not automatically equity or legal ownership. Journal posting remains gated on remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not post these amounts. Q-02.P6 does not modify, recalculate, or reopen these already identified initial-capital concepts. T-00 does not assign `DRAFT` to these already identified initial concepts.

### Q-03 / CA-4 — Eligibility and recognition of the confirmed initial contributions

**Status:** eligibility approved on 2026-12-21. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved. Remaining Q-02 posting remains open. T-01 through T-58 remain PENDIENTE.

**Approved decision:** every listed concept is eligible initial capital. Do not reclassify those concepts as pending eligibility.

**Still open:** remaining Q-02 questions and actual posting of recognition. Approved Q-02.P1 records the evidence and dual-approval procedure. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the expanded supporting-document catalog and the acceptance criteria for initial-capital payments. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5 and without reopening these already identified initial-capital concepts. Approved Q-02.P7 requires an explicit transition graph and does not itself approve the candidate transitions. Approved T-00 records that a newly created capital concept is born in `DRAFT` and that creation does not generate accounting recognition or a journal entry. Approved T-59 records permanence in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists. Remaining candidate transitions T-01 through T-58 remain PENDIENTE. T-00 does not assign `DRAFT` to the currently identified initial concepts. Eligibility does not imply accounting recognition. Dual approval does not automatically generate a recognition entry. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.

**Financial consequences:** Approved starting capitals 26407.00 and 34700.00; starting gap 8293.00. Ordinary later taxes and insurance remain ineligible unless a later decision says otherwise.

**Dependencies still open:** remaining Q-02 posting, Q-16 if acquisition costs later enter the equity formula.

---

### Q-02 / CA-5 — Documentary standard for recognizing initial contributions

**Priority:** C1 / C2

**Status:** still open. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved on 2026-12-21. Q-02 is not closed. T-01 through T-58 remain PENDIENTE.

**Approved decision — Q-02.P1:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P1 — Evidencia documental y aprobación del capital inicial**

Both owners expressly approved the following procedure for accounting recognition of initial-capital concepts.

Owner wording recorded with this approval:

Se aprueba el siguiente procedimiento para reconocer contablemente los conceptos de capital inicial:

#### 1. Aprobación obligatoria
- Todos los conceptos requieren aprobación expresa de Kevin y Beatriz.
- La elegibilidad de un concepto no implica su reconocimiento contable.
- No se genera ningún asiento de reconocimiento antes de completar ambas aprobaciones.

#### 2. Evidencia documental
Se admiten, entre otros:
- Facturas.
- Transferencias bancarias.
- Recibos.
- Escrituras.
- Justificantes bancarios.
- Otros documentos válidos que acrediten el pago.

#### 3. Declaración excepcional sin justificante
Cuando no exista documentación justificativa:
- El propietario que realizó el pago puede presentar una declaración expresa.
- Debe identificarse claramente que el concepto carece de justificante documental.
- La declaración debe identificar importe, fecha, concepto y propietario al que se atribuye.
- Requiere aprobación expresa de ambos propietarios.
- Nunca debe presentarse como si existiera evidencia documental.

#### 4. Trazabilidad
Conservar:
- Concepto e importe.
- Propietario al que se atribuye.
- Fecha del pago.
- Tipo de evidencia.
- Referencia al documento, cuando exista.
- Declaración, cuando corresponda.
- Estado de revisión.
- Identidad y fecha de cada aprobación.

#### 5. Reconocimiento contable
Solo después de completar la evidencia o declaración y ambas aprobaciones podrá generarse el asiento correspondiente.

La decisión no significa que los importes iniciales actualmente identificados estén ya contabilizados.

Approved domain consequences of Q-02.P1:

1. Every initial-capital concept requires express approval by Kevin and by Beatriz.
2. Eligibility of a concept does not imply its accounting recognition.
3. No recognition journal entry is generated before both approvals are complete.
4. Accepted documentary evidence includes, among others: invoices, bank transfers, receipts, deeds, bank supporting documents, and other valid documents that prove the payment.
5. When supporting documentation does not exist, the owner who made the payment may submit an express declaration. The concept must be clearly identified as lacking documentary evidence. The declaration must identify amount, date, concept, and the owner to whom it is attributed. The declaration requires express approval by both owners. It must never be presented as if documentary evidence existed.
6. Traceability retains: concept and amount; attributed owner; payment date; evidence type; document reference when a document exists; declaration when it applies; review status; identity and date of each approval.
7. The corresponding recognition entry may be generated only after evidence or the declaration is complete and both approvals are complete.
8. This decision does not mean that the currently identified initial amounts are already posted.

This approval does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Amounts, composition, and eligibility are confirmed by both owners. Recognition posting still writes capital equity. Q-02.P1 now records the evidence and dual-approval procedure for that posting step. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Earlier workshop options, retained as analysis:**

| Option | Meaning | Status after Q-02.P1 |
|--------|---------|----------------------|
| Q-02a | Bank transfer proofs plus acquisition invoices/settlement statements for each eligible line | Not selected as a mandatory pair. Q-02.P1 admits those document types among others |
| Q-02b | Owner declaration plus at least one supporting document per contribution | Not selected as the general rule. Q-02.P1 allows an exceptional declaration when no supporting document exists |
| Q-02c | Both owners must approve each recognition after documents are attached | Dual approval is approved by Q-02.P1. Q-02.P1 also allows an exceptional declaration without documentary evidence |
| Q-02d | One owner may recognize; the other may dispute later through reversal | Discarded for initial-capital recognition. No recognition entry is generated before both approvals |

**Approved decision — Q-02.P2:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P2 — Catálogo de estados de revisión**

Both owners expressly approved the following review-status catalog for initial-capital concepts. This approval does not modify Q-02.P1.

Owner wording recorded with this approval:

Registrar los siguientes estados:

- DRAFT: concepto todavía incompleto.
- PENDING_EVIDENCE: falta documentación o declaración.
- PENDING_APPROVAL: evidencia disponible, pero faltan aprobaciones.
- PARTIALLY_APPROVED: un propietario ha aprobado y el otro todavía no.
- REJECTED: algún propietario ha rechazado el concepto.
- APPROVED: ambos propietarios han aprobado y se cumplen los requisitos de reconocimiento.
- POSTED: se ha generado el asiento de reconocimiento contable.
- SUPERSEDED: concepto sustituido por una versión corregida, conservando el histórico.

Reglas adicionales aprobadas:

1. APPROVED y POSTED son estados distintos.
2. La aprobación de ambos propietarios no genera automáticamente un asiento contable.
3. POSTED solo se alcanza cuando se ha generado el asiento correspondiente.
4. Las correcciones posteriores deben conservar el historial.
5. Nunca se deben sobrescribir silenciosamente aprobaciones, declaraciones, evidencias o decisiones anteriores.
6. Los conceptos sustituidos deben conservar su trazabilidad y referencia a la versión que los reemplaza.

Approved domain consequences of Q-02.P2:

1. The allowed review statuses are `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`, with the meanings recorded above.
2. `APPROVED` and `POSTED` are distinct states.
3. Approval by both owners does not automatically generate an accounting journal entry.
4. `POSTED` is reached only when the corresponding recognition journal entry has been generated.
5. Later corrections must preserve history.
6. Approvals, declarations, evidence, and previous decisions must never be silently overwritten.
7. Substituted concepts must keep their traceability and a reference to the version that replaces them.
8. This decision does not mean that the currently identified initial amounts are already posted. No currently identified initial concept is recorded as `APPROVED` or `POSTED` by this approval.

This approval does not modify Q-02.P1. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P1 requires the review status to be retained. Q-02.P2 enumerates the allowed statuses and separates dual approval from journal posting. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — Q-02.P3:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P3 — Procedimiento ante aprobación retenida o rechazada**

Both owners expressly approved the following procedure when approval of an initial-capital concept is withheld or refused. This approval does not modify Q-02.P1 or Q-02.P2.

Owner wording recorded with this approval:

1. Si ninguno de los propietarios ha aprobado todavía el concepto y no existe una aprobación parcial, el concepto permanece en `PENDING_APPROVAL`.
2. Cuando un propietario aprueba y el otro todavía no se ha pronunciado, el concepto pasa a `PARTIALLY_APPROVED`.
3. Si cualquiera de los propietarios rechaza el concepto, este pasa a `REJECTED`.
4. Todo rechazo debe registrar el propietario que lo realiza, la fecha y el motivo.
5. Un concepto en estado `REJECTED` queda bloqueado para reconocimiento contable. No puede generar ningún asiento.
6. Para volver a tramitar un concepto rechazado, deberá crearse una nueva versión corregida.
7. La nueva versión deberá conservar una referencia al concepto anterior y su historial completo.
8. La nueva versión deberá someterse nuevamente al procedimiento de Q-02.P1 y Q-02.P2, incluyendo la aprobación explícita de ambos propietarios.
9. Las aprobaciones, rechazos, declaraciones y evidencias de versiones anteriores nunca se sobrescriben ni se trasladan automáticamente a la nueva versión.

Approved domain consequences of Q-02.P3:

1. If neither owner has yet approved the concept and no partial approval exists, the concept remains in `PENDING_APPROVAL`.
2. When one owner approves and the other has not yet pronounced, the concept moves to `PARTIALLY_APPROVED`.
3. If either owner rejects the concept, it moves to `REJECTED`.
4. Every rejection must record the owner who performs it, the date, and the reason.
5. A concept in `REJECTED` is blocked from accounting recognition. It cannot generate any journal entry.
6. To reprocess a rejected concept, a new corrected version must be created.
7. The new version must keep a reference to the previous concept and its complete history.
8. The new version must again undergo the Q-02.P1 and Q-02.P2 procedure, including the express approval of both owners.
9. Approvals, rejections, declarations, and evidence of previous versions are never overwritten and are never automatically transferred to the new version.
10. This decision does not mean that the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status by this approval.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept that has not yet been reviewed. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P2 named `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, and `REJECTED`. Q-02.P3 records what happens when approval is withheld or refused, and how a rejected concept may be reprocessed without overwriting history. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — Q-02.P4:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P4 — Granularidad de los asientos de reconocimiento**

Both owners expressly approved one recognition journal entry per initial-capital concept. This approval does not modify Q-02.P1, Q-02.P2, or Q-02.P3.

Owner wording recorded with this approval:

Se adopta el modelo de **un asiento de reconocimiento por cada concepto de capital inicial**.

Reglas:

1. Cada concepto inicial que cumpla Q-02.P1, Q-02.P2 y Q-02.P3 y obtenga la aprobación expresa de ambos propietarios podrá generar su propio asiento de reconocimiento.
2. Cada asiento debe conservar la trazabilidad con su concepto de origen, importe, propietario atribuido, evidencias o declaración y aprobaciones correspondientes.
3. No se agruparán conceptos diferentes en un único asiento de reconocimiento.
4. La corrección o sustitución de un concepto no modificará silenciosamente otros conceptos ni sus asientos.
5. Se conservará el historial de las correcciones y relaciones entre versiones conforme a las decisiones de inmutabilidad histórica ya aprobadas.
6. La aprobación de un concepto no genera automáticamente un asiento. `APPROVED` y `POSTED` continúan siendo estados distintos.
7. El estado `POSTED` solo se alcanza cuando existe el asiento correspondiente.

Approved domain consequences of Q-02.P4:

1. Each initial-capital concept that satisfies Q-02.P1, Q-02.P2, and Q-02.P3 and obtains the express approval of both owners may generate its own recognition journal entry.
2. Each recognition entry must keep traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals.
3. Different initial-capital concepts are not grouped into a single recognition journal entry.
4. Correction or substitution of one concept does not silently modify other concepts or their recognition entries.
5. The history of corrections and the relationships between versions is preserved according to the already approved historical-immutability decisions.
6. Approval of a concept does not automatically generate a recognition entry. `APPROVED` and `POSTED` remain distinct states.
7. `POSTED` is reached only when the corresponding recognition entry exists.
8. This decision does not mean that the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status by this approval.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept that has not yet been reviewed. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P1 through Q-02.P3 decide evidence, review status, and withheld or refused approval for each initial-capital concept. Q-02.P4 records that recognition, when it later occurs, uses one journal entry per concept rather than a grouped owner-total entry. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — Q-02.P5:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P5 — Criterios de aceptación de documentos justificativos**

Both owners expressly approved the expansion of the supporting-document catalog and the acceptance criteria for payments of initial-capital concepts. This approval does not modify Q-02.P1, Q-02.P2, Q-02.P3, or Q-02.P4.

Owner wording recorded with this approval:

Se amplía el catálogo de documentos que pueden utilizarse para acreditar los pagos correspondientes a conceptos de capital inicial.

Además de los documentos ya contemplados en Q-02.P1, se aceptan como posibles evidencias:

1. Extractos bancarios donde se identifique claramente el cargo.
2. Justificantes de pago con tarjeta.
3. Certificados emitidos por el beneficiario del pago.
4. Contratos y documentos firmados que, junto con la documentación correspondiente, permitan verificar que el pago se realizó.
5. Otros documentos verificables que permitan identificar el importe, la fecha, el concepto y el pagador.

#### Criterios de aceptación

- El documento debe permitir verificar razonablemente la realización del pago.
- Debe permitir identificar el importe, la fecha, el concepto y el pagador o propietario al que se atribuye.
- Un documento que únicamente acredite una obligación de pago no demuestra por sí solo que el pago se haya realizado.
- Los documentos incompletos, ambiguos o contradictorios requieren revisión adicional.
- Otros documentos no enumerados expresamente podrán aceptarse mediante revisión y aprobación de ambos propietarios.
- Una captura, anotación personal o declaración unilateral que no permita verificar el pago no se considerará automáticamente evidencia documental suficiente.
- Cuando no exista documentación justificativa, se podrá recurrir exclusivamente al procedimiento excepcional de declaración previsto en Q-02.P1, sin presentar dicha declaración como evidencia documental.

#### Trazabilidad

Se conservará la referencia al documento, su tipo, importe, fecha, concepto, pagador atribuido y resultado de la revisión.

La aceptación documental no sustituye la aprobación expresa de ambos propietarios ni genera automáticamente un asiento contable.

Approved domain consequences of Q-02.P5:

1. The catalog of documents that may be used to prove payments of initial-capital concepts is expanded.
2. In addition to the documents already contemplated in Q-02.P1, the following are accepted as possible evidence: bank statements in which the charge is clearly identified; card-payment receipts; certificates issued by the payment beneficiary; signed contracts and documents that, together with the corresponding documentation, allow verification that the payment was made; and other verifiable documents that allow identification of the amount, the date, the concept, and the payer.
3. The document must allow reasonable verification that the payment was made.
4. The document must allow identification of the amount, the date, the concept, and the payer or owner to whom it is attributed.
5. A document that only proves a payment obligation does not by itself prove that the payment was made.
6. Incomplete, ambiguous, or contradictory documents require additional review.
7. Documents not expressly listed may be accepted through review and approval by both owners.
8. A screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically considered sufficient documentary evidence.
9. When no supporting documentation exists, the only available path is the exceptional declaration procedure provided in Q-02.P1, without presenting that declaration as documentary evidence.
10. Traceability retains the document reference, its type, amount, date, concept, attributed payer, and review result.
11. Documentary acceptance does not replace the express approval of both owners and does not automatically generate an accounting journal entry.
12. This decision does not mean that the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status by this approval.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-02.P4. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept that has not yet been reviewed. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P1 listed accepted evidence types and allowed “other valid documents that prove the payment.” Q-02.P5 expands that catalog and records the acceptance criteria, including that a payment-obligation document is not by itself proof of payment, and that documentary acceptance does not replace dual approval or generate a journal entry. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — Q-02.P6:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P6 — Aplicación a aportaciones de capital posteriores**

Both owners expressly approved that the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions, under the conditions recorded below. This approval does not modify the content or meaning of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, or Q-02.P5. It expands their scope of application to later capital contributions.

Owner wording recorded with this approval:

Las reglas de Q-02.P1 a Q-02.P5 se aplicarán también a las aportaciones de capital posteriores, no iniciales, con las siguientes condiciones:

1. **Evidencias y declaraciones:** las aportaciones posteriores estarán sujetas a los criterios documentales y al procedimiento excepcional de declaración de Q-02.P1 y Q-02.P5.
2. **Estados de revisión:** se aplicarán el catálogo y las reglas de Q-02.P2.
3. **Aprobación y rechazo:** se aplicará el procedimiento de Q-02.P3, incluida la necesidad de una nueva versión corregida cuando exista un rechazo.
4. **Reconocimiento contable:** se mantendrá la granularidad de Q-02.P4: un asiento de reconocimiento por cada concepto de aportación posterior.
5. **Clasificación:** las aportaciones posteriores conservarán su propia clasificación y nunca se registrarán como capital inicial.
6. **Fecha:** cada aportación conservará su fecha real, sin modificarla para adaptarla a períodos anteriores.
7. **Historial:** se mantendrán la trazabilidad, las evidencias, las aprobaciones y las versiones de cada aportación. No se modificarán retroactivamente registros históricos.
8. **Separación conceptual:** extender estas reglas no implica modificar, recalcular ni reabrir los conceptos de capital inicial ya identificados.

La aprobación de una aportación tampoco genera automáticamente un asiento. Se mantienen las reglas de separación entre `APPROVED` y `POSTED`.

Approved domain consequences of Q-02.P6:

1. The rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions. This expands their scope of application. It does not change the recorded content or meaning of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, or Q-02.P5.
2. Later contributions are subject to the documentary criteria and the exceptional declaration procedure of Q-02.P1 and Q-02.P5.
3. The review-status catalog and rules of Q-02.P2 apply to later contributions.
4. The withheld-or-refused procedure of Q-02.P3 applies to later contributions, including the requirement of a new corrected version when a rejection exists.
5. Recognition of later contributions keeps the Q-02.P4 granularity: one recognition journal entry per later-contribution concept.
6. Later contributions keep their own classification and are never recorded as initial capital.
7. Each later contribution keeps its real date. That date is not changed to fit earlier periods.
8. Traceability, evidence, approvals, and versions of each later contribution are retained. Historical records are not modified retroactively.
9. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts.
10. Approval of a later contribution does not automatically generate a recognition journal entry. The separation between `APPROVED` and `POSTED` remains in force.
11. This decision does not mean that the currently identified initial amounts, or any later contribution, are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status by this approval. No later contribution is recorded as posted by this approval.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-02.P4. It does not modify Q-02.P5. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept that has not yet been reviewed. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P1 through Q-02.P5 were recorded for initial-capital concepts. Q-02.P6 expands the application of those rules to later, non-initial capital contributions, while keeping later contributions classified separately from initial capital, keeping each later contribution’s real date, and keeping already identified initial-capital concepts unmodified, unrecalculated, and not reopened. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — Q-02.P7:** **APROBADA POR AMBOS PROPIETARIOS.**

**Q-02.P7 — Principios del grafo de transiciones**

Both owners expressly approved the following principle for the lifecycle of capital concepts. This approval does not modify Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, or Q-02.P6. It does not convert any candidate transition into an approved rule.

Owner wording recorded with this approval:

El ciclo de vida de los conceptos de capital debe disponer de un grafo explícito de transiciones entre los estados de Q-02.P2:

- `DRAFT`
- `PENDING_EVIDENCE`
- `PENDING_APPROVAL`
- `PARTIALLY_APPROVED`
- `REJECTED`
- `APPROVED`
- `POSTED`
- `SUPERSEDED`

Todas las transiciones deberán estar definidas, justificadas y auditadas.

Para cada transición se deberá documentar:

1. Estado de origen.
2. Estado de destino.
3. Condiciones necesarias.
4. Acción que provoca la transición.
5. Actor autorizado para ejecutarla.
6. Evidencias y aprobaciones requeridas.
7. Efectos sobre el historial y las versiones.
8. Efectos sobre el reconocimiento contable.

Restricciones obligatorias:

- No se permitirán transiciones implícitas o automáticas que eludan las reglas aprobadas.
- Ninguna transición podrá generar un asiento por el mero hecho de alcanzar `APPROVED`.
- `POSTED` requiere la existencia del asiento correspondiente.
- Se mantendrán las reglas de rechazo y nueva versión corregida de Q-02.P3.
- Se mantendrá la inmutabilidad histórica.
- No se sobrescribirán aprobaciones, evidencias ni decisiones anteriores.
- No se modificarán Q-02.P1 a Q-02.P6.
- No se modificarán las decisiones aprobadas de Q-11.

Approved domain consequences of Q-02.P7:

1. The lifecycle of capital concepts must have an explicit transition graph among the Q-02.P2 states: `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`.
2. Every transition must be defined, justified, and audited.
3. Each transition must document: origin state; destination state; necessary conditions; the action that causes the transition; the actor authorized to execute it; required evidence and approvals; effects on history and versions; and effects on accounting recognition.
4. Implicit or automatic transitions that bypass the approved rules are not allowed.
5. No transition may generate a journal entry merely because the concept reaches `APPROVED`.
6. `POSTED` requires the existence of the corresponding recognition entry.
7. The Q-02.P3 rejection and corrected-new-version rules remain in force.
8. Historical immutability remains in force. Previous approvals, evidence, and decisions are not overwritten.
9. This decision does not modify Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, or Q-02.P6.
10. This decision does not modify the approved Q-11 decisions.
11. This decision does not approve the candidate transition table below. Candidate rows remain analysis until both owners approve them.
12. This decision does not mean that the currently identified initial amounts, or any later contribution, are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status by this approval.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-02.P4. It does not modify Q-02.P5. It does not modify Q-02.P6. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept that has not yet been reviewed. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P2 named the eight review statuses. Q-02.P3 recorded withheld-or-refused approval and reprocessing through a new corrected version. Q-02.P4 recorded that `POSTED` requires the corresponding recognition entry. Those decisions do not enumerate a complete, justified, and audited transition graph. Q-02.P7 requires that graph. Q-02.P7 itself does not approve the candidate table below. T-00 and T-59 are approved separately after Q-02.P7. Remaining candidate transitions T-01 through T-58 remain analysis until both owners approve them. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted.

**Approved decision — T-00:** **APROBADA POR AMBOS PROPIETARIOS.**

**T-00 — Creación de un concepto**

Both owners expressly approved the following creation rule for a new capital concept. This approval does not modify Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, or Q-02.P7. It does not modify the approved Q-11 decisions. It does not approve any other candidate transition.

Owner wording recorded with this approval:

1. Todo concepto nuevo de capital nace en estado `DRAFT`.
2. En su creación se identifica su naturaleza: capital inicial o aportación posterior.
3. Se identifica el propietario al que se atribuye.
4. La creación queda registrada en el historial.
5. La creación no genera reconocimiento contable ni asiento.
6. El concepto deberá seguir las reglas aplicables de Q-02.P1 a Q-02.P6.
7. Documentar la transición con los ocho campos exigidos por Q-02.P7.

T-00 is a creation event. It is not a directed pair among already existing review statuses.

Eight fields required by Q-02.P7:

1. **Estado de origen:** ninguno. El concepto todavía no existe. T-00 no parte de un estado de revisión previo.
2. **Estado de destino:** `DRAFT`.
3. **Condiciones necesarias:** se crea un concepto nuevo de capital; en la creación se identifica su naturaleza, capital inicial o aportación posterior; se identifica el propietario al que se atribuye. Esta aprobación no asigna estado a los conceptos iniciales actualmente identificados.
4. **Acción que provoca la transición:** la creación del concepto.
5. **Actor autorizado para ejecutarla:** esta aprobación no nombra un rol creador distinto de la identificación del propietario atribuido. Q-15 permanece abierta para el flujo general de aprobación. La creación no equivale a la aprobación de ninguno de los propietarios.
6. **Evidencias y aprobaciones requeridas:** la creación no requiere las aprobaciones de reconocimiento. El concepto deberá seguir las reglas aplicables de Q-02.P1 a Q-02.P6.
7. **Efectos sobre el historial y las versiones:** la creación queda registrada en el historial. Esta aprobación no crea una versión corregida ni decide T-57 o T-58.
8. **Efectos sobre el reconocimiento contable:** la creación no genera reconocimiento contable ni asiento.

Approved domain consequences of T-00:

1. Every new capital concept is born in status `DRAFT`.
2. At creation, the concept’s nature is identified as initial capital or later contribution.
3. At creation, the owner to whom the concept is attributed is identified.
4. Creation is recorded in history.
5. Creation does not generate accounting recognition or a journal entry.
6. After creation, the concept must follow the applicable rules of Q-02.P1 through Q-02.P6.
7. T-00 is documented with the eight fields required by Q-02.P7, as recorded above.
8. This decision does not assign a review status to any currently identified initial concept. Those concepts are not recorded as `DRAFT` by this approval.
9. This decision does not approve T-01 through T-58. In particular, it does not approve any later transition out of `DRAFT`, and it does not decide the starting status of a corrected new version after `REJECTED`.
10. This decision does not mean that the currently identified initial amounts, or any later contribution, are already posted.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-02.P4. It does not modify Q-02.P5. It does not modify Q-02.P6. It does not modify Q-02.P7. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P2 named `DRAFT` as a still-incomplete concept. Q-02.P7 required an explicit graph, including creation of a concept. T-00 records that a newly created capital concept is born in `DRAFT`, with nature and attributed owner identified, history recorded, and no accounting recognition. Remaining candidate transitions stay pending. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted and unassigned to a review status.

**Approved decision — T-59:** **APROBADA POR AMBOS PROPIETARIOS.**

**T-59 — Permanencia en PENDING_APPROVAL**

Both owners expressly approved the following permanence rule. T-59 is a permanence rule. It is not a transition between distinct states. This approval does not modify Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, or Q-02.P7. It does not modify the approved Q-11 decisions. It does not approve any other candidate transition. Q-02.P3 already recorded that if neither owner has yet approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. T-59 completes that stay as a Q-02.P7 graph record and adds the approved rules on mere passage of time and on later explicit actions.

Owner wording recorded with this approval:

1. Cuando ningún propietario ha aprobado y no existe aprobación parcial, el concepto permanece en `PENDING_APPROVAL`.
2. El mero transcurso del tiempo no provoca una transición de estado.
3. El mero transcurso del tiempo no crea una nueva versión.
4. El mero transcurso del tiempo no genera un asiento contable.
5. Las aprobaciones y rechazos posteriores requieren acciones explícitas y auditadas.
6. Documentar la permanencia y su condición con los ocho campos exigidos por Q-02.P7, identificándola como regla de permanencia y no como una transición entre estados distintos.

Eight fields required by Q-02.P7, recorded here as a permanence rule:

1. **Estado de origen:** `PENDING_APPROVAL`. T-59 no es una transición entre estados distintos.
2. **Estado de destino:** `PENDING_APPROVAL`. El concepto permanece en el mismo estado.
3. **Condiciones necesarias:** ningún propietario ha aprobado y no existe aprobación parcial.
4. **Acción que provoca la permanencia:** ninguna acción de cambio de estado. El mero transcurso del tiempo no provoca una transición. Las aprobaciones y rechazos posteriores requieren acciones explícitas y auditadas. Esta regla no aprueba T-17, T-18 ni ninguna otra transición candidata.
5. **Actor autorizado para ejecutarla:** la permanencia no requiere un actor. Las aprobaciones y rechazos posteriores requieren una acción explícita y auditada. Los actores y destinos de esas acciones posteriores permanecen sujetos a las decisiones ya aprobadas y a las transiciones candidatas todavía pendientes.
6. **Evidencias y aprobaciones requeridas:** la permanencia no exige nuevas evidencias ni aprobaciones. Las aprobaciones y rechazos posteriores requieren acciones explícitas y auditadas.
7. **Efectos sobre el historial y las versiones:** el mero transcurso del tiempo no crea una nueva versión. La permanencia no reescribe el historial. Las aprobaciones, evidencias y decisiones anteriores no se sobrescriben.
8. **Efectos sobre el reconocimiento contable:** el mero transcurso del tiempo no genera un asiento contable. Permanecer en `PENDING_APPROVAL` no reconoce capital.

Approved domain consequences of T-59:

1. When neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`.
2. Mere passage of time does not cause a status transition.
3. Mere passage of time does not create a new version.
4. Mere passage of time does not generate an accounting journal entry.
5. Later approvals and rejections require explicit and audited actions.
6. T-59 is documented with the eight fields required by Q-02.P7 and is identified as a permanence rule, not as a transition between distinct states.
7. This decision does not approve T-17, T-18, T-19, or any other remaining candidate transition. The recorded Q-02.P3 movements to `PARTIALLY_APPROVED` or `REJECTED` remain governed by Q-02.P3. Completing those movements as approved graph transitions remains pending.
8. This decision does not assign a review status to any currently identified initial concept.
9. This decision does not mean that the currently identified initial amounts, or any later contribution, are already posted.

This approval does not modify Q-02.P1. It does not modify Q-02.P2. It does not modify Q-02.P3. It does not modify Q-02.P4. It does not modify Q-02.P5. It does not modify Q-02.P6. It does not modify Q-02.P7. It does not modify Q-11.P1 through Q-11.P10. It does not change the previously confirmed initial-capital amounts: Kevin 26407.00, Beatriz 34700.00, combined 61107.00, starting difference 8293.00 in favor of Beatriz. It does not close Q-02. It does not assign a review status to any currently identified initial concept. It does not authorize Prisma models, migrations, interfaces, or application code.

**Why it matters:** Q-02.P3 already recorded remaining in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists. Q-02.P7 required every graph record to be documented with eight fields. T-59 completes that permanence record, confirms that mere passage of time does not change status, create a version, or generate a journal entry, and requires later approvals and rejections to be explicit and audited. Remaining candidate transitions stay pending. Remaining Q-02 questions stay open, and the currently identified amounts remain unposted and unassigned to a review status.

**Candidate transition table — analysis only, except the separately approved T-00 and T-59 records**

The table below enumerates every directed pair among the eight Q-02.P2 states. A remaining-in-the-same-state is not a transition between states. Creation of a concept, and the starting status of a corrected new version, are recorded separately because they are not directed pairs among existing states.

Classification used in this table:

- **PENDIENTE:** the complete transition, including the eight documentation fields required by Q-02.P7, is not defined by already approved decisions.
- **PENDIENTE — restricciones ya aprobadas:** already approved decisions constrain the behavior, but they do not complete the eight documentation fields. Those constraints remain in force. The candidate is still not an approved graph rule.
- **APROBADA POR AMBOS PROPIETARIOS:** recorded only for T-00 and T-59. Those two records are approved separately from Q-02.P7.

No directed-pair row T-01 through T-56 is approved. T-57 and T-58 remain PENDIENTE. Status meanings from Q-02.P2 are not themselves transition rules. Q-02.P7 itself does not approve the candidate table.

Already approved constraints that remain in force while the graph is pending:

- Q-02.P2: `APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate a journal entry. `POSTED` is reached only when the corresponding recognition entry has been generated. Later corrections preserve history. Previous approvals, declarations, evidence, and decisions are never silently overwritten. Substituted concepts keep their traceability and a reference to the replacing version.
- Q-02.P3: if neither owner has yet approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. When one owner approves and the other has not yet pronounced, the concept moves to `PARTIALLY_APPROVED`. If either owner rejects, the concept moves to `REJECTED`, recording the owner, date, and reason. A `REJECTED` concept cannot generate any journal entry. Reprocessing requires a new corrected version. Previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred.
- Q-02.P4: recognition uses one journal entry per concept. Approval does not automatically generate an entry. `POSTED` is reached only when the corresponding recognition entry exists.
- Q-02.P1 and Q-02.P5: evidence or an identified exceptional declaration, plus express approval by both owners, are required before recognition. Documentary acceptance does not replace dual approval and does not generate a journal entry.
- Q-02.P6: the same catalog and procedures apply to later, non-initial capital contributions. Later contributions keep their own classification and real date.

Q-02.P3 does not name the origin state of the recorded movements to `PARTIALLY_APPROVED` or `REJECTED`. Q-02.P2 names `SUPERSEDED` as a substituted concept, and Q-02.P3 requires a new corrected version after rejection, but neither decision states that the previous version becomes `SUPERSEDED`. Remaining in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists is an already approved Q-02.P3 stay rule, not a candidate transition between two states. Approved T-59 records that stay as a permanence rule with the eight Q-02.P7 fields. Approved T-00 records creation of a new capital concept in `DRAFT`. Neither approval converts T-01 through T-58 into approved graph rules.

| ID | Origen | Destino | Clasificación | Condiciones | Acción | Actor autorizado | Evidencias y aprobaciones | Historial y versiones | Reconocimiento contable |
|----|--------|---------|---------------|-------------|--------|------------------|---------------------------|-----------------------|-------------------------|
| T-01 | `DRAFT` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-02 | `DRAFT` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-03 | `DRAFT` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-04 | `DRAFT` | `REJECTED` | PENDIENTE | PENDIENTE. Q-02.P3 records that rejection moves a concept to `REJECTED`, but does not name `DRAFT` as an origin | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-05 | `DRAFT` | `APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Reaching `APPROVED` must not itself generate a journal entry |
| T-06 | `DRAFT` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. `POSTED` requires the corresponding recognition entry |
| T-07 | `DRAFT` | `SUPERSEDED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-08 | `PENDING_EVIDENCE` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-09 | `PENDING_EVIDENCE` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE. Q-02.P2 defines `PENDING_EVIDENCE` as missing documentation or declaration, and `PENDING_APPROVAL` as evidence available with approvals missing. Those meanings are not a transition rule | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-10 | `PENDING_EVIDENCE` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-11 | `PENDING_EVIDENCE` | `REJECTED` | PENDIENTE | PENDIENTE. Q-02.P3 records that rejection moves a concept to `REJECTED`, but does not name `PENDING_EVIDENCE` as an origin | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-12 | `PENDING_EVIDENCE` | `APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Reaching `APPROVED` must not itself generate a journal entry |
| T-13 | `PENDING_EVIDENCE` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. `POSTED` requires the corresponding recognition entry |
| T-14 | `PENDING_EVIDENCE` | `SUPERSEDED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-15 | `PENDING_APPROVAL` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-16 | `PENDING_APPROVAL` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-17 | `PENDING_APPROVAL` | `PARTIALLY_APPROVED` | PENDIENTE — restricciones ya aprobadas | Q-02.P3: one owner has approved and the other has not yet pronounced. Q-02.P3 does not name the origin state. Remaining fields of the eight-field record: PENDIENTE | Q-02.P3: approval by one owner while the other has not pronounced. Complete graph action record: PENDIENTE | PENDIENTE. Q-02.P3 refers to an owner, without completing the authorized-actor field as a graph record | PENDIENTE. Q-02.P1 requires identity and date of each approval to be retained | Previous approvals, declarations, evidence, and decisions must not be silently overwritten | No recognition entry is generated by this movement |
| T-18 | `PENDING_APPROVAL` | `REJECTED` | PENDIENTE — restricciones ya aprobadas | Q-02.P3: either owner rejects. Q-02.P3 does not name the origin state. Remaining fields: PENDIENTE | Q-02.P3: rejection by an owner. Complete graph action record: PENDIENTE | The rejecting owner, under Q-02.P3. Complete authorized-actor graph record: PENDIENTE | The rejection must record the owner, date, and reason | Previous approvals, rejections, declarations, and evidence are not overwritten | A `REJECTED` concept cannot generate any journal entry |
| T-19 | `PENDING_APPROVAL` | `APPROVED` | PENDIENTE | PENDIENTE. Q-02.P3 records that one approval with the other owner not yet pronounced moves the concept to `PARTIALLY_APPROVED`. Simultaneous dual approval is not enumerated | PENDIENTE | PENDIENTE | PENDIENTE. Q-02.P1 and Q-02.P2 require both owners’ approvals and that recognition requirements are met before `APPROVED` | PENDIENTE | PENDIENTE. Reaching `APPROVED` must not itself generate a journal entry |
| T-20 | `PENDING_APPROVAL` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. `POSTED` requires the corresponding recognition entry. Reaching `APPROVED` must not itself generate that entry |
| T-21 | `PENDING_APPROVAL` | `SUPERSEDED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-22 | `PARTIALLY_APPROVED` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-23 | `PARTIALLY_APPROVED` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-24 | `PARTIALLY_APPROVED` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE. Withdrawal or invalidation of the first approval is not enumerated | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE |
| T-25 | `PARTIALLY_APPROVED` | `REJECTED` | PENDIENTE — restricciones ya aprobadas | Q-02.P3: either owner rejects. Q-02.P3 does not name the origin state. Remaining fields: PENDIENTE | Q-02.P3: rejection by an owner. Complete graph action record: PENDIENTE | The rejecting owner, under Q-02.P3. Complete authorized-actor graph record: PENDIENTE | The rejection must record the owner, date, and reason | Previous approvals, rejections, declarations, and evidence are not overwritten | A `REJECTED` concept cannot generate any journal entry |
| T-26 | `PARTIALLY_APPROVED` | `APPROVED` | PENDIENTE | PENDIENTE. Q-02.P2 defines `APPROVED` as both owners having approved and recognition requirements being met. That meaning is not itself a transition rule. The second approval is not enumerated as a graph edge | PENDIENTE | PENDIENTE | PENDIENTE. Q-02.P1 requires both owners’ express approval | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE. Reaching `APPROVED` must not itself generate a journal entry |
| T-27 | `PARTIALLY_APPROVED` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. `POSTED` requires the corresponding recognition entry |
| T-28 | `PARTIALLY_APPROVED` | `SUPERSEDED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-29 | `REJECTED` | `DRAFT` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version to reprocess a rejected concept, and does not reopen the rejected version | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous-version history must not be overwritten | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-30 | `REJECTED` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version rather than reopening the rejected version | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-31 | `REJECTED` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version rather than reopening the rejected version | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-32 | `REJECTED` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version rather than reopening the rejected version | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-33 | `REJECTED` | `APPROVED` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version that again undergoes Q-02.P1 and Q-02.P2, including both owners’ express approval | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous-version approvals are never automatically transferred | PENDIENTE. A `REJECTED` concept cannot generate any journal entry. Reaching `APPROVED` must not itself generate a journal entry |
| T-34 | `REJECTED` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A `REJECTED` concept cannot generate any journal entry. `POSTED` requires the corresponding recognition entry |
| T-35 | `REJECTED` | `SUPERSEDED` | PENDIENTE | PENDIENTE. Q-02.P3 requires a new corrected version. Q-02.P2 defines `SUPERSEDED` as replaced by a corrected version. Neither decision states that creating that new version moves the rejected concept to `SUPERSEDED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. The substituted concept must keep its traceability and a reference to the replacing version if it becomes `SUPERSEDED` | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-36 | `APPROVED` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-37 | `APPROVED` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-38 | `APPROVED` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE |
| T-39 | `APPROVED` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE |
| T-40 | `APPROVED` | `REJECTED` | PENDIENTE | PENDIENTE. Q-02.P3 records that rejection moves a concept to `REJECTED`, but does not name `APPROVED` as an origin | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE. A `REJECTED` concept cannot generate any journal entry |
| T-41 | `APPROVED` | `POSTED` | PENDIENTE — restricciones ya aprobadas | Q-02.P2 and Q-02.P4: `POSTED` is reached only when the corresponding recognition entry exists. Dual approval does not automatically generate that entry. The posting action, actor, and remaining conditions: PENDIENTE | PENDIENTE. Generation of the corresponding recognition entry is required for `POSTED`. The authorized posting action is not enumerated as a graph rule | PENDIENTE | PENDIENTE. Q-02.P1 requires evidence or an identified declaration and both approvals before recognition | PENDIENTE. Later corrections must preserve history | `POSTED` requires the corresponding recognition entry. Reaching `APPROVED` must not itself generate that entry. One recognition entry per concept |
| T-42 | `APPROVED` | `SUPERSEDED` | PENDIENTE | PENDIENTE. Later corrections must preserve history. The correction path from `APPROVED` is not enumerated | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. If the concept is substituted, it must keep its traceability and a reference to the replacing version | PENDIENTE. Correction of one concept must not silently modify its recognition entries, because none exists yet if it is only `APPROVED` |
| T-43 | `POSTED` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Posted history must not be silently overwritten | PENDIENTE. A posted recognition entry must not be silently rewritten |
| T-44 | `POSTED` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A posted recognition entry must not be silently rewritten |
| T-45 | `POSTED` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE. A posted recognition entry must not be silently rewritten |
| T-46 | `POSTED` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals must not be silently overwritten | PENDIENTE. A posted recognition entry must not be silently rewritten |
| T-47 | `POSTED` | `REJECTED` | PENDIENTE | PENDIENTE. Q-02.P3 records that rejection moves a concept to `REJECTED`, but does not name `POSTED` as an origin | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Previous approvals and the posted entry must not be silently overwritten | PENDIENTE. A posted recognition entry must not be silently deleted. A `REJECTED` concept cannot generate any journal entry |
| T-48 | `POSTED` | `APPROVED` | PENDIENTE | PENDIENTE. Reversal or un-posting is not enumerated by Q-02.P1 through Q-02.P6 | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Posted history must not be silently overwritten | PENDIENTE. A posted recognition entry must not be silently rewritten |
| T-49 | `POSTED` | `SUPERSEDED` | PENDIENTE | PENDIENTE. Later corrections must preserve history. The correction path from `POSTED` is not enumerated | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. If the concept is substituted, it must keep its traceability and a reference to the replacing version | PENDIENTE. Correction of one concept must not silently modify other concepts or their entries |
| T-50 | `SUPERSEDED` | `DRAFT` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. A superseded concept must keep its traceability | PENDIENTE |
| T-51 | `SUPERSEDED` | `PENDING_EVIDENCE` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-52 | `SUPERSEDED` | `PENDING_APPROVAL` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-53 | `SUPERSEDED` | `PARTIALLY_APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-54 | `SUPERSEDED` | `REJECTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE |
| T-55 | `SUPERSEDED` | `APPROVED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. Reaching `APPROVED` must not itself generate a journal entry |
| T-56 | `SUPERSEDED` | `POSTED` | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE | PENDIENTE. `POSTED` requires the corresponding recognition entry |

Related lifecycle events that are not directed pairs among existing states:

| ID | Event | Clasificación | Notes |
|----|-------|---------------|-------|
| T-00 | Creation of a capital concept and assignment of its initial review status | APROBADA POR AMBOS PROPIETARIOS | Every new capital concept is born in `DRAFT`. Creation identifies nature and attributed owner, is recorded in history, and does not generate accounting recognition or a journal entry. The eight Q-02.P7 fields are recorded above. This approval does not assign `DRAFT` to any currently identified initial concept and does not approve T-57 |
| T-57 | Starting review status of a corrected new version after `REJECTED` | PENDIENTE | Q-02.P3 requires the new version to undergo Q-02.P1 and Q-02.P2 again. It does not name the new version’s starting status. T-00 does not decide T-57 |
| T-58 | Fate of the previous version when a corrected new version is created after `REJECTED`, `APPROVED`, or `POSTED` | PENDIENTE | Q-02.P2 defines `SUPERSEDED`. Q-02.P3 requires a new version after rejection. Neither decision states when the previous version becomes `SUPERSEDED` |
| T-59 | Remaining in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists | APROBADA POR AMBOS PROPIETARIOS — regla de permanencia, no una transición entre estados distintos | When neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Mere passage of time does not change status, create a new version, or generate a journal entry. Later approvals and rejections require explicit and audited actions. The eight Q-02.P7 fields are recorded above. This approval does not approve T-17, T-18, or any other remaining candidate |

**Ambiguities presented for decision by both owners**

These questions are analysis only, except where a later approved decision is named. None of them is decided by Q-02.P7. T-00 decides only the starting status of a newly created capital concept.

1. What is the initial review status of a newly created capital concept: `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, or another approved status depending on completeness? Approved T-00: every new capital concept is born in `DRAFT`. This does not assign a status to the currently identified initial concepts, and it does not decide T-57.
2. May a concept skip `DRAFT` or `PENDING_EVIDENCE` when the file is already complete, or must every concept pass through those states?
3. What action, actor, and evidence complete `PENDING_EVIDENCE` → `PENDING_APPROVAL`, including the exceptional declaration path?
4. When the second owner approves a `PARTIALLY_APPROVED` concept, does it move to `APPROVED`? What remaining recognition requirements must already be met?
5. May both owners approve at the same time, skipping `PARTIALLY_APPROVED`, or must the first approval always produce `PARTIALLY_APPROVED`?
6. From which origin states may an owner reject a concept: only `PENDING_APPROVAL` and `PARTIALLY_APPROVED`, or also `DRAFT`, `PENDING_EVIDENCE`, `APPROVED`, or `POSTED`?
7. After rejection, does the rejected version remain `REJECTED`, or does it become `SUPERSEDED` when the corrected new version is created?
8. What is the starting review status of that corrected new version?
9. May a rejected version be reopened without creating a new version? Q-02.P3 currently requires a new corrected version.
10. Who may generate the recognition entry that takes an `APPROVED` concept to `POSTED`, and is that a distinct authorized action after dual approval?
11. May an owner withdraw an approval before the concept is `APPROVED`? If so, what is the destination state, and how is the withdrawn approval retained without overwrite?
12. If evidence later proves incomplete, ambiguous, or contradictory, may the concept return from `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, or `APPROVED` to `PENDING_EVIDENCE`?
13. How is an `APPROVED` but not yet `POSTED` concept corrected? Does it become `SUPERSEDED`, and what is the starting status of the replacement?
14. How is a `POSTED` concept corrected or reversed? Does it become `SUPERSEDED`, remain `POSTED` with a linked correction, or follow another approved path?
15. Is `SUPERSEDED` terminal? Is `POSTED` terminal except through an approved correction path?
16. Who is the authorized actor for each transition: either owner, both owners, the attributed payer, or a later Q-15 workflow role?
17. Is documentary review a transition, or an in-state review result that does not itself change status?
18. Which skip transitions, if any, are forbidden because they would bypass evidence, dual approval, rejection, or posting?
19. Does the same graph apply unchanged to later, non-initial capital contributions under Q-02.P6?
20. When, if ever, are the currently identified initial concepts assigned a review status, and by which approved transition?

Q-02 remains open. The remaining candidate table does not authorize posting of the currently identified initial amounts. T-00 and T-59 do not authorize that posting either.

**Still pending under Q-02:**

1. Application of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, and Q-02.P5 to each currently identified initial concept. No concept is recorded as having completed evidence or an identified declaration and both approvals. No currently identified initial concept is assigned a Q-02.P2 review status. The currently identified amounts are not posted. Approved Q-02.P6 does not reopen or modify those already identified initial-capital concepts. Approved Q-02.P7 does not assign those statuses either. Approved T-00 does not assign `DRAFT` to those already identified initial concepts. Approved T-59 does not assign `PENDING_APPROVAL` to those concepts.
2. Approval of the remaining explicit transition graph among the eight Q-02.P2 states. Q-02.P7 approves the principle that the graph must exist, be justified, and be audited, and that each transition must document the eight required fields. It does not itself approve the candidate transitions. T-00 and T-59 are now approved by both owners. Candidate transitions T-01 through T-58 remain PENDIENTE. Already approved constraints from Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, and Q-02.P7 remain in force. Q-02.P3 specifies remaining in `PENDING_APPROVAL` when neither owner has approved and no partial approval exists, moving to `PARTIALLY_APPROVED` when one owner has approved and the other has not yet pronounced, moving to `REJECTED` if either owner rejects, and reprocessing a rejected concept through a new corrected version. Approved T-59 completes the permanence in `PENDING_APPROVAL` as a Q-02.P7 record. It does not approve the later movements to `PARTIALLY_APPROVED` or `REJECTED` as graph transitions. Q-02.P6 applies that catalog to later contributions and does not enumerate the remaining transition graph.

**Financial consequences:** Until remaining Q-02 completion and actual posting, approved initial eligible capital must not post `EQUITY.CAPITAL.*`. After that posting, recognized capitals are Kevin 26407.00 and Beatriz 34700.00, and the official starting gap is 8293.00. Those amounts are unchanged by Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59. Dual approval alone does not post those amounts. Documentary acceptance alone does not post those amounts. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Later, non-initial capital contributions also do not post until they complete the Q-02.P6 procedure and a recognition entry exists. Approval of a later contribution does not itself post it. Later contributions are never recorded as initial capital. Creation of a new capital concept does not generate a journal entry. Mere passage of time while a concept remains in `PENDING_APPROVAL` does not generate a journal entry. No candidate transition generates a journal entry merely because a concept reaches `APPROVED`. `POSTED` requires the corresponding recognition entry.

**Dependencies:** Q-15 for the general approval workflow; Q-17 for document storage; Q-22 for capital recognition timing of later contributions. Eligibility of the initial concepts is already approved. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not decide Q-15, Q-17, Q-22, Q-23, CA-2, EQ-5, or EQ-6. T-00 does not name a creating role beyond identifying the attributed owner. T-01 through T-58 remain PENDIENTE. No application code, Prisma model, migration, or interface is implied.


---

## 3. Mortgage and amortization

Confirmed: principal 252000.00, rate 2.05% fixed, 360 months, start 2026-10-16. Unknown: monthly installment, payment day, first installment date, method, day-count, fees.

Exact illustration only, not a bank figure: `252000.00 × 0.0205 / 12 = 430.50`. A pre-rounded monthly rate can change that cent.

### Q-09 — Schedule inputs, method, day-count, fees, installment amount

**Priority:** C1 / C2

**Why it matters:** Interest, principal, outstanding balance, 50/50 interest shares, and the approved monthly capital-attribution formula all depend on these inputs. The formula uses real monthly `P`. Inventing the installment would corrupt every mortgage fixture.

**Available options:**

| Sub-decision | Options |
|--------------|---------|
| Method | French annuity; other method stated in the contract; use lender schedule as source of truth and treat formula as check only |
| Day-count / monthly rate | annual/12; 30/360; actual/actual; lender-stated convention |
| Rate precision | Compute `principal × annual / 12` then round cents; pre-round monthly rate to N decimals |
| Dates | Payment day and first installment date from contract or first bank advice |
| Installment composition | Interest + principal only; also fees/insurance inside the bank debit |
| Source of monthly amount | Lender schedule; first reconciled bank advice; formula after method confirmation |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Lender schedule as source of truth | Matches the contract the bank will actually charge | Formula engine becomes a variance check |
| Confirmed formula | Independent projection and extraordinary-repayment regeneration | Must match bank cents or Q-28 is hit every month |
| Include fees in installment splits | Bank debit classifies completely | Fees need categories (Q-10) and must stay out of capital unless approved |

**Recommended option, if justified:** Workshop analysis only: take dates, installment amount, fees, and method from the contract or lender schedule; do not adopt French/annual/12 until confirmed. Not a selection.

**Financial consequences:** Monthly interest expense, principal reduction, outstanding liability, and any principal-based equalization suggestion. First-period interest is 430.50 only under the exact unrounded annual/12 convention.

**Dependencies:** Q-28, Q-10, EQ-M1, Q-01 if P2/P4. Q-11 is resolved documentarily; HALF-UP converts a Decimal interest result to cents after exact intermediate calculation. Rate convention remains Q-09.

---

### Q-11 — Rounding mode and residual cent policy

**Priority:** C1

**Status:** **RESUELTA / CERRADA DOCUMENTALMENTE** — Q-11.P1 through Q-11.P10 approved on 2026-12-21. No internal Q-11 decision remains pending. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11.

**Approved decision — Q-11.P1:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved this accounting priority order for resolving rounding conflicts:

1. Conserve amortized principal `P` exactly.
2. Avoid negative capital attributions.
3. Prevent the posted differential from inverting or exceeding the pending equalization balance `G`.
4. Approach the target differential as closely as possible, accepting a 0.01 EUR deviation only when that deviation is mathematically inevitable.

This approval does not modify EQ-8 or the 200.00 EUR monthly target. It does not itself choose the residual-cent assignee, decide fixed versus alternating residual assignment, resolve ties between equally close assignments, close 0.01 EUR pending-differential cases, decide the residual of 50/50 splits, or choose the general rounding mode. Those items are approved separately: residual assignment as Q-11.P6, equally close ties as Q-11.P7, 0.01 EUR pending-differential cases as Q-11.P8, 50/50 capital or expense residuals as Q-11.P9, and HALF-UP as the general rounding mode as Q-11.P10. Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately below.

**Approved decision — Q-11.P2:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly discarded independent rounding of Kevin’s and Beatriz’s capital attributions. The attributions must be determined jointly, guaranteeing that:

- Both attributions are posted in whole cents.
- The sum of both attributions equals amortized principal `P` exactly.
- Any residual cent is resolved by an explicit allocation rule.

This approval does not itself choose who receives the residual cent or decide whether assignment is fixed or alternating. It does not itself resolve ties between equally close assignments or close 0.01 EUR pending-differential cases. It does not modify EQ-8 or the 200.00 EUR monthly target. The whole-cent posting constraint in Q-11.P2 applies to the two capital attributions. Q-11.P3 is approved separately below as the general Decimal-calculation and whole-cent official-accounting rule. Q-11.P4 is approved separately below as the period-traceability requirement. Q-11.P5 is approved separately below as the last-cent inversion rule. Q-11.P6 is approved separately below as the alternating residual-cent assignment rule required by Q-11.P2. Q-11.P7 is approved separately below as the equally close cent-pair tie rule. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. Q-11.P2 continues to discard independent rounding of the two capital attributions after P10. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P3:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved:

1. Internal monetary calculations use exact decimal arithmetic (`Decimal`), avoiding errors derived from binary floating-point precision.
2. Official accounting records exclusively amounts expressed in whole cents. Fractional-cent postings are not allowed.

Owner wording recorded with this approval:

1. Los cálculos monetarios internos utilizarán aritmética decimal exacta (`Decimal`), evitando errores derivados de la precisión binaria de coma flotante.
2. La contabilidad oficial registrará exclusivamente importes expresados en céntimos enteros. No se permitirán contabilizaciones de fracciones de céntimo.

This approval does not itself determine the general rounding mode, how to resolve 0.01 EUR closings, or the residuals of 50/50 capital or expense splits. It does not itself choose who receives the residual cent or whether residual assignment is fixed or alternating. It does not itself resolve ties between equally close assignments. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P4 is approved separately below as the period-traceability requirement. Q-11.P5 is approved separately below as the last-cent inversion rule. Q-11.P6 is approved separately below as the alternating residual-cent assignment rule. Q-11.P7 is approved separately below as the equally close cent-pair tie rule. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P4:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved that each equalization period must retain the following data:

| Field | Description |
|-------|-------------|
| `P` | Principal amortized in the period |
| `D_calculated` | Differential calculated after applying the EQ-8 limits |
| `D_posted` | Differential actually posted |
| `kevin_allocation` | Final capital attribution to Kevin |
| `beatriz_allocation` | Final capital attribution to Beatriz |
| `residual_recipient` | Owner of the residual cent, when one exists |
| `rounding_adjustment` | Difference between the calculated differential and the posted differential |
| `rounding_policy_version` | Version of the rounding policy applied |

Owner wording recorded with this approval:

Cada periodo de igualación deberá conservar los siguientes datos:

| Campo | Descripción |
|-------|-------------|
| `P` | Principal amortizado del periodo |
| `D_calculated` | Diferencial calculado después de aplicar los límites de EQ-8 |
| `D_posted` | Diferencial realmente contabilizado |
| `kevin_allocation` | Atribución final de capital a Kevin |
| `beatriz_allocation` | Atribución final de capital a Beatriz |
| `residual_recipient` | Titular del céntimo residual, cuando exista |
| `rounding_adjustment` | Diferencia entre el diferencial calculado y el contabilizado |
| `rounding_policy_version` | Versión de la política de redondeo aplicada |

This approval does not itself choose who receives the residual cent or decide whether assignment is fixed or alternating. It does not itself resolve ties or 0.01 EUR closings, or choose the general rounding mode. Recording `residual_recipient` on a period does not by itself select a standing residual assignee. Approved Q-11.P6 uses `residual_recipient` to record who received the residual in each period. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P5 is approved separately below as the last-cent inversion rule. Q-11.P6 is approved separately below as the alternating residual-cent assignment rule. Q-11.P7 is approved separately below as the equally close cent-pair tie rule. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. Historical period figures stay attached to the stored rounding-policy version. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P5:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved that if posting the last cent would invert equalization:

- The close is not forced.
- The cent is conserved as pending.
- Negative capital attributions are not allowed.
- The pending equalization differential is not exceeded.
- The balance remains open until it can be resolved respecting the approved accounting priorities.

Owner wording recorded with this approval:

Si contabilizar el último céntimo provoca que la igualación se invierta:

- No se fuerza el cierre.
- Se conserva el céntimo como pendiente.
- No se permiten atribuciones de capital negativas.
- No se supera el diferencial pendiente de igualación.
- El saldo permanece abierto hasta que pueda resolverse respetando las prioridades contables aprobadas.

This approval does not itself choose who receives the residual cent or decide whether assignment is fixed or alternating. It does not itself resolve ties between equally close assignments, close 0.01 EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P6 is approved separately below as the alternating residual-cent assignment rule. Q-11.P7 is approved separately below as the equally close cent-pair tie rule. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. A last cent conserved as pending under this rule is not an assigned residual and does not advance the Q-11.P6 sequence. This approval itself did not close Q-11. After P10, Q-11 is resolved and closed documentarily. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P6:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved that residual-cent assignment alternates between Kevin and Beatriz.

Initial sequence:

1. First residual cent: Kevin.
2. Second residual cent: Beatriz.
3. Third residual cent: Kevin.
4. Fourth residual cent: Beatriz.
5. Continue alternating thereafter.

The alternation advances only when a residual cent actually needs assignment. Periods without a residual cent do not alter the sequence.

Owner wording recorded with this approval:

La asignación del céntimo residual será alternada entre Kevin y Beatriz.

Secuencia inicial:

1. Primer céntimo residual: Kevin.
2. Segundo céntimo residual: Beatriz.
3. Tercer céntimo residual: Kevin.
4. Cuarto céntimo residual: Beatriz.
5. Continuar alternando sucesivamente.

La alternancia solo avanza cuando existe un residual que realmente necesita asignación. Los periodos sin céntimo residual no alteran la secuencia.

Registration and traceability approved with this decision:

- Use `residual_recipient`, defined in Q-11.P4, to record who received the residual in each period.
- Maintain historical traceability.
- Kevin is the first recipient.

This approval does not itself resolve ties between equally close assignments, close 0.01 EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P7 is approved separately below as the equally close cent-pair tie rule. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. The Q-11.P9 sequences are independent of this equalization alternation. This approval itself did not close Q-11. After P10, Q-11 is resolved and closed documentarily. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P7:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved that when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6.

Sequence:

1. Kevin.
2. Beatriz.
3. Kevin.
4. Beatriz.
5. Continue alternating.

Turn-consumption rule approved with this decision:

- Tie resolution and assignment of the residual cent belong to the same accounting event.
- One residual consumes a single alternation turn.
- The sequence does not advance twice because the tie was resolved and the residual assigned.
- Periods without a residual do not consume or modify the turn.
- Kevin remains the first recipient.

Owner wording recorded with this approval:

Cuando existan dos pares de atribuciones en céntimos enteros igualmente cercanos al diferencial calculado, el empate se resolverá utilizando la misma secuencia alternada de Q-11.P6.

Secuencia:

1. Kevin.
2. Beatriz.
3. Kevin.
4. Beatriz.
5. Continuar alternando.

Regla de consumo del turno:

- La resolución de un empate y la asignación del céntimo residual pertenecen al mismo evento contable.
- Un mismo residual consume un único turno de alternancia.
- No se debe avanzar dos veces por resolver el empate y asignar el residual.
- Los periodos sin residual no consumen ni modifican el turno.
- Kevin sigue siendo el primer receptor.

Q-11.P7 uses the sequence already approved in Q-11.P6. It does not create a second alternation sequence. Approved Q-11.P1 priorities and Q-11.P5 last-cent inversion handling still apply. A conserved pending cent is not an assigned residual and does not consume the alternation turn.

This approval does not itself close 0.01 EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. The Q-11.P9 sequences are independent of this equalization alternation. This approval itself did not close Q-11. After P10, Q-11 is resolved and closed documentarily. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P8:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved the treatment of pending 0.01 EUR differentials:

1. If the pending cent can be assigned without inverting equalization, it will be assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7.
2. If assigning the last cent would invert equalization, the close will not be forced. The cent will remain pending.
3. If there is no later operation that allows resolving it, the 0.01 EUR balance will remain open, without artificial adjustments or tolerance closures.

Owner wording recorded with this approval:

1. Si el céntimo pendiente puede asignarse sin invertir la igualación, se asignará respetando las prioridades de Q-11.P1 y las reglas de asignación de Q-11.P2–P7.
2. Si asignar el último céntimo provocaría invertir la igualación, no se forzará el cierre. El céntimo permanecerá pendiente.
3. Si no existe una operación posterior que permita resolverlo, el saldo de 0,01 € permanecerá abierto, sin ajustes artificiales ni cierres por tolerancia.

Q-11.P8 applies the already approved priorities and assignment rules to a pending 0.01 EUR differential. It does not modify Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, or Q-11.P7. A conserved pending cent is not an assigned residual and does not advance the Q-11.P6 sequence.

This approval does not itself decide 50/50 capital or expense residuals, or choose the general rounding mode. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P9 is approved separately below as the residuals in 50/50 splits. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. This approval itself did not close Q-11. After P10, Q-11 is resolved and closed documentarily. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P9:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved residuals in 50/50 splits. Two independent alternating sequences are approved.

A. 50/50 capital splits:

1. First residual cent: Kevin.
2. Second: Beatriz.
3. Third: Kevin.
4. Continue alternating.
5. Maintain an independent counter for this category.

B. 50/50 expense splits:

1. First residual cent: Kevin.
2. Second: Beatriz.
3. Third: Kevin.
4. Continue alternating.
5. Maintain an independent counter for this category.

Common rules:

- Each counter advances exclusively when a real residual exists.
- Exact splits without a residual do not consume or modify the turn.
- The capital and expense sequences are independent of each other.
- Both sequences are independent of the equalization alternation defined in Q-11.P6 and Q-11.P7.
- These rules are not used to modify EQ-8 or the 200.00 EUR monthly target.

Owner wording recorded with this approval:

Se aprueban dos secuencias de alternancia independientes:

A. Repartos 50/50 de capital

- Primer céntimo residual: Kevin.
- Segundo: Beatriz.
- Tercero: Kevin.
- Continuar alternando.
- Mantener un contador independiente para esta categoría.

B. Repartos 50/50 de gastos

- Primer céntimo residual: Kevin.
- Segundo: Beatriz.
- Tercero: Kevin.
- Continuar alternando.
- Mantener un contador independiente para esta categoría.

Reglas comunes:

- Cada contador avanza exclusivamente cuando existe un residual real.
- Los repartos exactos sin residual no consumen ni modifican el turno.
- Las secuencias de capital y gastos son independientes entre sí.
- Ambas secuencias son independientes de la alternancia de igualación definida en Q-11.P6 y Q-11.P7.
- No utilizar estas reglas para modificar EQ-8 ni el objetivo mensual de 200,00 €.

Q-11.P9 decides the residual of 50/50 capital splits and 50/50 expense splits. It does not modify Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, or Q-11.P8. An equalization residual that is not a 50/50 capital or expense split remains under the Q-11.P6 and Q-11.P7 sequence.

This approval does not itself choose the general rounding mode. It does not modify EQ-8 or the 200.00 EUR monthly target. Q-11.P10 is approved separately below as HALF-UP, the general rounding mode. This approval itself did not close Q-11. After P10, Q-11 is resolved and closed documentarily. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Approved decision — Q-11.P10:** **APROBADA POR AMBOS PROPIETARIOS.**

Both owners expressly approved HALF-UP as the general mode for converting Decimal monetary results into two-decimal accountable amounts.

Owner wording recorded with this approval:

Se aprueba HALF-UP como modo general para convertir resultados monetarios decimales en importes contabilizables de dos posiciones decimales.

Alcance:

- HALF-UP es el modo general de redondeo monetario.
- Se aplica al convertir resultados decimales en importes contabilizables expresados en céntimos.
- Los empates exactos se redondean alejándose de cero.
- No se permite contabilizar fracciones de céntimo.

Excepciones y prioridades:

1. **Igualación:** Q-11.P1–P8 prevalecen sobre HALF-UP. No aplicar redondeos independientes a las atribuciones de Kevin y Beatriz.
2. **Repartos 50/50:** Q-11.P9 prevalece sobre HALF-UP para asignar residuales. Mantener las dos secuencias independientes de capital y gastos.
3. **Precisión interna:** conservar aritmética decimal exacta durante los cálculos intermedios. No realizar redondeos prematuros.
4. **Histórico:** los registros históricos no se recalculan automáticamente al adoptar HALF-UP. Conservar sus importes y la política de redondeo con la que fueron generados.
5. **Contabilidad:** no permitir contabilizaciones inferiores al céntimo.

Q-11.P10 does not modify Q-11.P1 through Q-11.P9, EQ-8, or the 200.00 EUR monthly target. Independent HALF-UP rounding of Kevin’s and Beatriz’s capital attributions remains discarded. A 50/50 residual is assigned by the independent capital or expense sequence of Q-11.P9. Historical records keep the amounts and the rounding-policy version with which they were generated. After this approval, no internal Q-11 decision remains pending. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11. No application code, Prisma model, migration, or interface is implied. See [rounding-policy-workshop.md](rounding-policy-workshop.md).

**Why it matters:** Allocation, interest, principal, and policy suggestions must be deterministic. Odd-cent 50/50 splits and interest rounding change owner shares and schedule lines.

**Available options:**

| Rounding mode (resolved) | Residual policy (resolved) |
|---------------|-----------------|
| R-HALF-UP — **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P10 | Approved Q-11.P6 / Q-11.P7: equalization residual alternation, Kevin first |
| R-HALF-EVEN — not selected | Approved Q-11.P9: independent 50/50 capital and 50/50 expense sequences, Kevin first |
| R-HALF-DOWN — not selected | Historical alternatives below are not selected |
| | A-OWNER-A leftover cent always Kevin |
| | A-OWNER-B leftover cent always Beatriz |
| | A-FIRST-NAMED stable owner-id order |
| | A-LARGEST-SHARE larger unrounded share, then stable id |
| | A-EXPENSE-BEARER funding owner if known, else A-FIRST-NAMED |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| R-HALF-UP | Common commercial EUR convention. Selected as Q-11.P10 | More amounts round away from zero |
| R-HALF-EVEN | Reduces directional bias over many ties | Tie rule must be specified for the Decimal library. Not selected. |
| R-HALF-DOWN | Conservative | Systematic downward bias. Not selected. |
| Approved Q-11.P6 / Q-11.P7 / Q-11.P9 alternation | Independent sequences; no permanent one-owner bias | Requires persisted counters and residual history |
| A-OWNER-A / A-OWNER-B | Simple | Permanent cent bias to one owner. Not selected. |
| A-FIRST-NAMED | Deterministic, no extra state | Still a fixed assignee unless ids change. Not selected. |
| A-LARGEST-SHARE | Follows the math of the split | Equals A-FIRST-NAMED on exact 50/50. Not selected. |
| A-EXPENSE-BEARER | Residual follows funding when known | Joint-pool expenses still need a fallback. Not selected. |

**Recommended option, if justified:** Earlier workshop analysis preferred R-HALF-UP plus a deterministic residual rule. That analysis is retained as history. The approved selections are Q-11.P6–P9 for residual assignment and Q-11.P10 for HALF-UP. Q-09 rate convention remains a separate pending decision. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals.

**Financial consequences:** Owner analytic expense shares, projected interest/principal, stored AllocationApplication cents, and equalization posted cents under the approved Q-11.P1 priorities, the approved Q-11.P2 joint-determination rule, the approved Q-11.P3 Decimal and whole-cent official-accounting rules, the approved Q-11.P4 period-traceability requirement, the approved Q-11.P5 last-cent inversion rule, the approved Q-11.P6 alternating residual-cent assignment, the approved Q-11.P7 equally close cent-pair tie rule, the approved Q-11.P8 treatment of pending 0.01 EUR differentials, the approved Q-11.P9 residuals in 50/50 splits, and the approved Q-11.P10 HALF-UP general rounding mode. Bank amounts stay as imported cents. Historical records keep the amounts and rounding policy with which they were generated.

**Dependencies:** Q-09, Q-12, Q-26, Q-28. Q-11.P1 through Q-11.P10 are approved. Q-11 is resolved and closed documentarily. Remaining dependencies are external to Q-11.

---

### Q-28 — Bank actuals versus schedule projection

**Priority:** C1 / C2

**Why it matters:** The journal must post real cash classification. If bank interest/principal differs from the projection, one figure must win.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-28a | Post bank advice / statement split; keep projection as expected baseline; record variance |
| Q-28b | Post projection; force bank classification to match schedule |
| Q-28c | Block reconciliation until bank and projection agree within 0.00 |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-28a | Bank replica stays true; cash reconciles | Reports must show expected vs actual |
| Q-28b | Schedule stays tidy | Overwrites bank evidence |
| Q-28c | No silent variance | Operations stall on 0.01 differences |

**Recommended option, if justified:** Workshop analysis only: Q-28a. Bank cents are facts. Not a selection.

**Financial consequences:** Posted interest expense, principal reduction, and any owner-funded capital equal the posted split. Variance does not invent a second cash movement.

**Dependencies:** Q-09, Q-11, Q-08.

---

### EQ-M1 — After extraordinary repayment: lower payment or shorter term

**Priority:** C1

**Why it matters:** Future interest, principal, and installment amounts change. Past posted periods stay unchanged either way.

**Available options:**

| Option | Meaning |
|--------|---------|
| EQ-M1a | Keep end date; recalculate a lower payment |
| EQ-M1b | Keep payment; shorten remaining term |
| EQ-M1c | Follow the lender’s written choice for each repayment |
| EQ-M1d | Record the bank’s new schedule after the repayment; do not regenerate independently |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| EQ-M1a | Term unchanged; monthly cash need falls | Payment amount changes |
| EQ-M1b | Payment unchanged; finishes earlier | Term and period count change |
| EQ-M1c | Matches contract/lender decision | Each repayment needs the lender outcome |
| EQ-M1d | Avoids formula drift vs bank | Projections wait for lender figures |

**Recommended option, if justified:** No recommendation without the contract. Workshop analysis only: EQ-M1c or EQ-M1d avoid inventing the bank’s rule.

**Financial consequences:** Future interest expense, future principal, remaining term, and any P2/P4 suggestion that uses principal or remaining months. Eligible capital still depends on who funded the repayment.

**Dependencies:** Q-09, Q-28, Q-22.

---

### Q-10 — Shared mortgage expense subcategories

**Priority:** C2 / C3

**Why it matters:** “Shared mortgage expenses” are allocated 50/50 by default. Unlisted fees may be misclassified as principal or interest.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-10a | Owners list fee types from the contract (opening fee, periodic fee, insurance collected by lender, etc.) |
| Q-10b | One category `shared_mortgage_expense` until subtypes are needed |
| Q-10c | Any non-interest, non-principal mortgage debit stays uncategorized until classified |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-10a | Clean reports and allocation | Needs the contract fee list |
| Q-10b | Simple MVP | Weak reporting |
| Q-10c | No guessed category | More unclassified rows |

**Recommended option, if justified:** Workshop analysis only: Q-10a if the contract lists fees; otherwise Q-10c. Not a selection.

**Financial consequences:** Expense totals and 50/50 shares. These amounts remain ineligible capital unless later explicitly approved.

**Dependencies:** Q-09, Q-12.

---

## 4. Expense allocation and settlements

Confirmed: default 50/50 for the listed shared categories; rules are dated and configurable; expenses stay separate from capital.

### Q-12 — Allocation rule scope

**Priority:** C2

**Why it matters:** Rule lookup keys determine which percentage applies to a historical expense.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-12a | Rules by category and effective date, one property, one owner pair |
| Q-12b | Also vary by bank account |
| Q-12c | Also vary by property if more properties exist later |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-12a | Matches current household; simple history | Cannot express account-specific shares |
| Q-12b | Joint vs personal payment could use different shares | Mixes funding channel with expense burden |
| Q-12c | Future-proof | Unnecessary schema now if only one property exists |

**Recommended option, if justified:** Workshop analysis only: Q-12a for MVP, consistent with A-01/A-04. Not a selection.

**Financial consequences:** Which AllocationRule and AllocationApplication rows are written. Capital and ownership unchanged.

**Dependencies:** Q-06, Q-11, Q-26.

---

### Q-26 — Date that drives allocation and as-of reports

**Priority:** C2

**Why it matters:** A rule change near month-end assigns different owner shares depending on booking date vs value date. As-of reports must use one economic date.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-26a | Booking date |
| Q-26b | Value date when present, else booking date |
| Q-26c | Explicit allocation date, defaulting to booking date |
| Q-26d | Booking date for cash reports; recognition date for capital reports |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-26a | Always present on imports | Value-date economics ignored |
| Q-26b | Closer to bank value | Missing value dates need a fallback |
| Q-26c | Handles exceptions | Extra field and audit |
| Q-26d | Cash and capital as-of stay honest | Two date concepts in reports |

**Recommended option, if justified:** Workshop analysis only: Q-26a or Q-26c for expenses; capital as-of by recognition date. Not a selection.

**Financial consequences:** Which dated rule applies, which period totals move, and historical reproducibility after rule changes.

**Dependencies:** Q-11, Q-12, bank import fields (Q-05).

---

### Q-21 — Inter-owner expense settlement balance

**Priority:** C2 / C3

**Why it matters:** 50/50 allocation currently answers “who bears this cost?” It does not create “who owes whom.” If one owner paid personally, a settlement ledger may be needed. That ledger must stay separate from capital equalization.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-21a | MVP reports allocated shares only; no settlement balance |
| Q-21b | Track settlement only when an expense is owner-funded rather than joint_pool |
| Q-21c | Full running settlement balance for all allocated expenses |
| Q-21d | Defer settlement; joint-pool payments need no owner-to-owner transfer |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-21a / Q-21d | Smaller schema; no mix-up with the capital gap | Personal payments may leave an unspoken debt |
| Q-21b | Settlement appears only when cash left one owner | Requires reliable funding attribution |
| Q-21c | Complete “who owes whom” | Easy to confuse with equalization; joint-pool expenses may create artificial debts |

**Recommended option, if justified:** No selection. If almost all shared costs are paid from the joint account, Q-21a/Q-21d may be enough. If personal payments are common, Q-21b is the narrower ledger.

**Financial consequences:** A settlement balance is a new money layer. It must not reduce or increase recognized capital or the equalization gap.

**Dependencies:** Q-06, CA-1, Q-27, Q-07.

---

## 5. Bank accounts and transactions

Confirmed: joint-account movements are in scope; transfers must not create income or expense; classification is explicit; duplicate imports must be detectable.

### Q-06 — Joint account only, or also personal accounts

**Priority:** C2

**Why it matters:** Personal accounts change the ledger, transfer model, opening balances, and how owner funding is evidenced.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-06a | MVP tracks only the joint household account |
| Q-06b | Track joint plus named personal accounts |
| Q-06c | Track joint fully; record personal payments as external evidenced events without full personal ledgers |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-06a | Smallest cash model | Personal payments need Q-27 |
| Q-06b | Complete cash trail for owner funding | More imports, reconciliations, and privacy surface |
| Q-06c | Captures direct owner payments without full personal books | Evidence quality depends on documents |

**Recommended option, if justified:** No selection. Q-06a is viable only if Q-27 is also answered.

**Financial consequences:** Which `ASSET.BANK.*` accounts exist; whether owner transfers are internal ledger pairs or external inflows; FundingTrail sources.

**Dependencies:** Q-05, Q-07, Q-23, Q-24, Q-27.

---

### Q-07 — Funding owner when the joint account pays a mortgage installment

**Priority:** C1 / C2

**Why it matters:** Principal paid from the joint account is eligible capital only when an owner actually funded it. Prior personal-to-joint transfers must not be counted twice.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-07a | User sets funding on the principal split; no automatic link to earlier transfers |
| Q-07b | User sets funding and links one or more prior owner transfers; capital consumes those links |
| Q-07c | Standing instruction, for example “Kevin funds principal,” still requiring monthly confirmation |
| Q-07d | Leave principal `unattributed` until funding is declared; liability still posts |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-07a | Simple | Weak double-count protection |
| Q-07b | Traceable; supports CR-C | Matching effort |
| Q-07c | Less monthly typing | Standing rules can become inferred funding if confirmation is skipped |
| Q-07d | Safe default | Capital and gap wait |

**Recommended option, if justified:** Workshop analysis only: Q-07b with Q-07d as the unmatched default. Standing instructions must still confirm. Not a selection.

**Financial consequences:** Liability falls when principal posts. Capital and gap move only after funding and recognition. Interest remains 50/50 expense regardless of principal funding.

**Dependencies:** Q-22, Q-23, CA-1, CA-2, Q-06.

---

### CA-1 — Default funding mode for new joint outflows

**Priority:** C2

**Why it matters:** The default appears on every imported debit. A silent `owner` default would invent capital. The choice is between “unknown” and “shared pool, no capital credit.”

**Available options:**

| Option | Meaning |
|--------|---------|
| CA-1a | Default `unattributed` |
| CA-1b | Default `joint_pool` for ordinary expenses; principal stays `unattributed` until declared |
| CA-1c | Default `joint_pool` for all joint outflows including principal |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| CA-1a | No implied claim; capital cannot post by accident | Users must confirm funding more often |
| CA-1b | Expenses can post quickly; principal still gated | Two defaults to explain |
| CA-1c | Fast posting | Principal would default to no capital credit, which may hide real owner funding until someone notices |

**Recommended option, if justified:** Workshop analysis only: CA-1a or CA-1b. Never default to `owner`. Not a selection.

**Financial consequences:** Expense posting can proceed under `joint_pool` or `unattributed`. Capital recognition remains blocked until owner funding is explicit.

**Dependencies:** Q-07, Q-21, Q-22.

---

### Q-27 — Payments made outside the joint account

**Priority:** C2

**Why it matters:** Direct owner payment of mortgage principal or expenses can be eligible capital or owner-funded cost. If personal accounts are out of scope, the event still needs a cash and evidence model.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-27a | Out of MVP; all tracked payments go through the joint account |
| Q-27b | Manual external-payment record with owner, amount, date, document; no personal ledger |
| Q-27c | Require personal-account tracking (implies Q-06b) |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-27a | Simple | Cannot record real direct payments |
| Q-27b | Captures funding without full personal books | Joint bank balance will not show the cash |
| Q-27c | Complete cash history | Larger MVP |

**Recommended option, if justified:** No selection. If direct payments happened or will happen, Q-27a is incomplete.

**Financial consequences:** Mortgage liability can fall without a joint-account debit only if an external payment is recorded. Capital still needs owner funding and recognition.

**Dependencies:** Q-06, Q-22, Q-23, Q-21.

---

### Q-05 — First bank and CSV format

**Priority:** C2 / C3

**Why it matters:** Parser fields determine dates, amounts, references, and duplicate keys.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-05a | One named bank and one redacted CSV dialect first |
| Q-05b | Multiple banks/formats in MVP |
| Q-05c | Manual entry first; CSV after a sample format is approved |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-05a | Focused importer and tests | Other banks wait |
| Q-05b | Broader coverage | More parsers and duplicate rules |
| Q-05c | Unblocks ledger without import | Reconciliation workload stays manual |

**Recommended option, if justified:** Workshop analysis only: Q-05a once a redacted sample structure is available. Not a selection. Real exports must not be committed.

**Financial consequences:** Import does not change classification rules. Wrong parsing changes cash, dates, and later allocation.

**Dependencies:** Q-08, Q-26, Q-06.

---

### Q-08 — Duplicate-detection key

**Priority:** C2

**Why it matters:** A second import of the same statement must not double cash, expenses, principal, or capital.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-08a | Bank-provided unique movement id |
| Q-08b | Hash of account + booking date + amount + direction + reference + description |
| Q-08c | File fingerprint plus row identity |
| Q-08d | Combination: bank id if present, else Q-08b, plus file fingerprint |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-08a | Strongest when the bank supplies it | Not all CSVs have a stable id |
| Q-08b | Works without bank ids | Collisions if two genuine identical movements exist |
| Q-08c | Stops re-import of the same file | Misses overlapping files with the same movements |
| Q-08d | Practical coverage | More rules to test |

**Recommended option, if justified:** Workshop analysis only: Q-08d after Q-05 reveals available fields. Not a selection.

**Financial consequences:** Duplicate posting would double every downstream layer that depends on that cash event.

**Dependencies:** Q-05, Q-06.

---

### Q-25 — Income classification catalog

**Priority:** C2 / C3

**Why it matters:** Inflows must not default to income or capital. Misclassified salary or refunds would distort reports; misclassified capital would distort equalization.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-25a | Minimal catalog: income, owner transfer in, capital contribution, refund, internal transfer, uncategorized |
| Q-25b | Detailed income types (salary, interest income, refund subtypes) |
| Q-25c | All unclassified inflows remain uncategorized until reviewed |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-25a | Enough to keep capital separate | Limited income reporting |
| Q-25b | Richer reports | More setup |
| Q-25c | No guessed income | More review work |

**Recommended option, if justified:** Workshop analysis only: Q-25a plus Q-25c for anything unmatched. Not a selection.

**Financial consequences:** Income increases bank cash and income accounts. Capital increases only after explicit capital classification and recognition.

**Dependencies:** Q-22, CA-1, Q-06.

---

### Q-24 — Opening journal recipe

**Priority:** C2

**Why it matters:** Opening cash, opening mortgage liability, and any property asset posting determine every later balance. Opening cash must come from statements, not from 26407.00 / 34700.00.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-24a | Opening bank cash from statements; opening mortgage liability 252000.00; do not book property asset yet |
| Q-24b | Also book property asset at purchase price 280000.00 |
| Q-24c | Also book property asset at valuation 315000.00 |
| Q-24d | Defer all openings until Q-16 equity formula is approved |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-24a | Cash and loan can be tracked; equity stays uncomputed | Net-worth reports wait |
| Q-24b | Purchase-price asset on books | Mixes with unknown acquisition costs; equity formula still open |
| Q-24c | Uses declared valuation | Valuation use is not approved |
| Q-24d | Avoids premature openings | Mortgage outstanding cannot be journal-derived yet |

**Recommended option, if justified:** Workshop analysis only: Q-24a. Not a selection.

**Financial consequences:** Bank opening affects cash only. Liability opening of 252000.00 does not allocate debt to owners and does not create owner capital. Property booking would affect equity reports.

**Dependencies:** Q-06, Q-16, statement availability.

---

### Q-20 — EUR-only permanently, or multi-currency later

**Priority:** C2

**Why it matters:** Money type, journal scale, and import design change if another currency appears.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-20a | EUR only, permanently |
| Q-20b | EUR for MVP; multi-currency out of scope but not forbidden forever |
| Q-20c | Multi-currency in MVP |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-20a | Simplest money type | Costly to reverse later |
| Q-20b | MVP stays simple; future ADR possible | Schema should avoid painting into a corner |
| Q-20c | Flexible | FX rates, rounding, and reports expand immediately |

**Recommended option, if justified:** Workshop analysis only: Q-20b. Not a selection.

**Financial consequences:** All current figures are EUR. No FX gain/loss exists unless Q-20c is chosen.

**Dependencies:** Q-05, Q-11.

---

## 6. Ownership and legal structure

Confirmed: two co-owners share the property and mortgage. Legal ownership percentages are **not** specified. They must not be inferred from 50/50 expenses or from confirmed initial contributions.

A display such as Kevin 26407/61107 is forbidden: those figures are approved initial eligible-capital totals, not approved title shares.

### Q-04 / EQ-4 — Meaning of “equal” and legal ownership share

**Priority:** C1

**Why it matters:** The confirmed objective equalizes recognized capital contributions. If legal title is not 50/50, owners must say whether equalization still targets equal capital, or a capital ratio matching title. The share itself must be stated, not calculated.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-04a | Record legal shares when known; equalization still targets equal recognized capital |
| Q-04b | Equalization targets capital in proportion to legal shares |
| Q-04c | Leave legal shares unspecified; equalization targets equal recognized capital |
| Q-04d | Owners state the legal percentages now (values must come from the owners / title documents) |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-04a | Keeps title and capital as separate layers | Two owner ratios may differ and need explanation in reports |
| Q-04b | Aligns capital with title if that is the true agreement | Changes the confirmed “equal contributions” objective; needs approved percentages |
| Q-04c | No invented title data | Reports show ownership as unspecified |
| Q-04d | Ownership layer can be stored | Requires documentary title evidence |

**Recommended option, if justified:** No recommendation on the percentages. Workshop analysis only: keep legal share unspecified until documents exist, and do not infer it. Whether “equal” stays equal capital is an owner decision.

**Financial consequences:** Q-04b would change the equalization target and remaining catch-up. Q-04a/Q-04c leave gap math as Beatriz recognized − Kevin recognized. Expense 50/50 remains independent in all options.

**Dependencies:** EQ-4, Q-16, Q-02 if title documents are stored.

---

### Q-16 — Property equity formula

**Priority:** C1 / C3

**Why it matters:** Equity is a required distinct balance. Valuation minus mortgage, purchase price minus mortgage, and recognized capital are different numbers. The wrong formula misstates owner wealth.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-16a | Equity = approved property value − outstanding mortgage; specify whether value is purchase price, valuation, or later appraisal |
| Q-16b | Equity also capitalizes approved acquisition costs |
| Q-16c | Report household net assets from journal accounts only, after openings are approved |
| Q-16d | Do not compute equity in MVP; show inputs only |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-16a | Simple snapshot | Value basis must be chosen; ignores costs |
| Q-16b | Closer to cash invested | Initial eligibility is approved; owners must still decide whether those costs enter the equity formula |
| Q-16c | Follows the ledger | Requires Q-24 openings, including whether the property asset is booked |
| Q-16d | No false precision | Objective “distinguish property equity” stays uncomputed |

**Recommended option, if justified:** No formula recommendation. Workshop analysis only: do not use 315000.00 − outstanding mortgage, or confirmed initial contributions, until owners choose the formula.

**Financial consequences:** Equity reports only. Bank, expenses, principal, capital, and equalization stay separately computed.

**Dependencies:** Q-04, Q-24. Initial eligibility is approved; Q-16 still chooses whether those costs enter equity.

---

## 7. Security and operations

These decisions do not change amortization formulas. They do change who can alter classifications, how evidence is stored, and which reports are accepted as true.

### Q-13 — Beatriz login identity

**Priority:** C4, with C2 effect on owner master data

**Why it matters:** Reports, audit logs, and user accounts need a stable identity for the second owner. The display name is confirmed as Beatriz. Login identity remains open.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-13a | Owners provide the login identifier now |
| Q-13b | Keep code `partner` until go-live; login identifier configurable |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-13a | Reports and audit are readable immediately | Personal data handling |
| Q-13b | Faster setup | Login identity stays generic |

**Recommended option, if justified:** No recommendation. The login identifier must come from the owners. Display name Beatriz is already confirmed.

**Financial consequences:** None, provided identity is not used as funding evidence.

**Dependencies:** Q-14, Q-15.

---

### Q-14 — Tailscale-only versus application authentication

**Priority:** C4

**Why it matters:** Tailscale limits network access. It does not identify which owner classified a transaction or recognized capital. Architecture rules require authenticating private endpoints.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-14a | Tailscale only; shared app session |
| Q-14b | Local users for Kevin and Beatriz (password or passkey) |
| Q-14c | OIDC via a self-hosted identity provider |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-14a | Simplest | Weak per-user audit |
| Q-14b | Mutations attributable to an owner | Credential management on the NAS |
| Q-14c | Strong identity | Heaviest operations |

**Recommended option, if justified:** Workshop analysis only: Q-14b, matching ADR-0005’s unapproved recommendation. Not a selection.

**Financial consequences:** Indirect. Weak identity makes capital recognition and corrections harder to attribute.

**Dependencies:** Q-13, Q-15.

---

### Q-15 — Equal admin versus approval workflow

**Priority:** C3 / C4

**Why it matters:** Recognition, reversals, and policy changes alter official money. The household must decide whether one owner can do these alone.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-15a | Both owners equal admins; each action attributed and audited |
| Q-15b | Sensitive actions require the other owner’s approval: recognition, reversal, policy change, opening balances |
| Q-15c | One owner administers; the other is read-only except for assigned reviews |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-15a | Fast household operations | Either owner can change official capital |
| Q-15b | Shared control over official figures | Work waits for the second owner |
| Q-15c | Clear operator | Weak joint control |

**Recommended option, if justified:** No selection. Approved Q-02.P1 requires express approval by Kevin and Beatriz for initial-capital recognition. Approved Q-02.P3 records withheld or refused approval of initial-capital concepts. Those decisions do not select Q-15 for the general approval workflow. EQ-6b remains unselected.

**Financial consequences:** Who can move declared capital to recognized, reverse postings, or activate an equalization policy.

**Dependencies:** Q-02, Q-14, EQ-6, EQ-7.

---

### Q-17 — Document storage constraints

**Priority:** C4

**Why it matters:** Recognition and mortgage events depend on stored evidence. Limits affect which files can support Q-02.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-17a | Owners set path, max size, MIME allow-list, checksum, backup coupling |
| Q-17b | Conservative defaults proposed later in the documents feature spec, then approved |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-17a | Constraints match the NAS immediately | Needs owner/ops input now |
| Q-17b | Workshop can finish money decisions first | Documents feature stays draft |

**Recommended option, if justified:** Workshop analysis only: decide money questions first; approve Q-17 before recognition workflows go live. Not a selection.

**Financial consequences:** If required documents cannot be stored, initial contributions that rely on documentary evidence cannot complete Q-02.P1. The exceptional declaration path remains available only when no supporting document exists, and that declaration must never be presented as documentary evidence.

**Dependencies:** Q-02, Q-18.

---

### Q-18 — Backup and restore RPO/RTO

**Priority:** C4

**Why it matters:** PostgreSQL is the financial source of truth. Restore objectives determine backup design, not formulas.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-18a | Owners state acceptable data-loss window and restore time |
| Q-18b | Daily dump + document copy as a minimum proposal, then approve RPO/RTO |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-18a | Backup matches household risk | Needs an explicit owner statement |
| Q-18b | Concrete starting point | May be tighter or looser than owners want |

**Recommended option, if justified:** No numeric recommendation. Owners must state RPO/RTO.

**Financial consequences:** A restore older than the last reconciled posting loses cash and capital history after that point.

**Dependencies:** Q-17.

---

### Q-19 — MVP report list

**Priority:** C3 / C4

**Why it matters:** Reports must label layers. The MVP list decides which calculations need acceptance fixtures first.

**Available options:**

| Option | Meaning |
|--------|---------|
| Q-19a | Minimum set: bank balance, expenses by category and owner share, interest vs principal, outstanding mortgage, recognized capital, approved starting difference vs posted recognized gap |
| Q-19b | Q-19a plus equity snapshot after Q-16 |
| Q-19c | Owners add or remove reports |

**Advantages and disadvantages:**

| Option | Advantages | Disadvantages |
|--------|------------|---------------|
| Q-19a | Matches confirmed distinct balances | Equity omitted until formula exists |
| Q-19b | Complete vision set | Blocked on Q-16 |
| Q-19c | Fits actual use | Needs an explicit list |

**Recommended option, if justified:** Workshop analysis only: Q-19a as the first acceptance set; equity after Q-16. Not a selection.

**Financial consequences:** Reports display ledger results; they must not become a second source of totals.

**Dependencies:** Q-16, Q-04, Q-21. Q-11 is resolved and closed documentarily.

---

## Decisions that must be resolved first

These affect financial calculations or the database model. Resolve them before schema design or implementation.

Approved on 2026-12-21:

- Q-03 / EQ-2 eligibility of every listed initial concept, with amounts Kevin 26407.00 and Beatriz 34700.00.
- Q-01 MVP equalization mechanism: 200.00 EUR monthly net capital difference in favor of Kevin.
- EQ-8: applied differential limited by amortized principal and by the pending equalization balance.
- Q-11.P1: accounting priorities for equalization rounding conflicts.
- Q-11.P2: joint determination of the two capital attributions; independent rounding discarded.
- Q-11.P3: Decimal internal calculations and whole-cent official accounting.
- Q-11.P4: period traceability for equalization.
- Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities.
- Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. `residual_recipient` records who received the residual in each period.
- Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual assignment belong to the same accounting event. One residual consumes a single alternation turn. Periods without a residual do not consume or modify the turn.
- Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures.
- Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. The first residual of 50/50 capital splits goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. The first residual of 50/50 expense splits goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. Each counter advances only when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization alternation. These rules do not modify EQ-8 or the 200.00 EUR monthly target.
- Q-11.P10: HALF-UP is the general monetary rounding mode. Exact ties round away from zero. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Intermediate calculations keep exact Decimal arithmetic. Historical records are not recalculated automatically. Fractional-cent postings are not allowed. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11.
- Q-02.P1: documentary evidence and approval of initial capital. Every initial-capital concept requires express approval by Kevin and Beatriz. Eligibility does not imply accounting recognition. No recognition entry is generated before evidence or an identified exceptional declaration and both approvals. A declaration without documentary evidence must never be presented as documentary evidence. Traceability retains concept, amount, attributed owner, payment date, evidence type, document reference when present, declaration when applicable, review status, and identity and date of each approval. This decision does not mean the currently identified initial amounts are already posted. Q-02 remains open.
- Q-02.P2: catalog of review statuses. Allowed statuses: `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`. `APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate an accounting journal entry. `POSTED` is reached only when the corresponding recognition entry has been generated. Later corrections preserve history. Previous approvals, declarations, evidence, and decisions are never silently overwritten. Substituted concepts keep their traceability and a reference to the replacing version. This decision does not mean the currently identified initial amounts are already posted. Q-02.P1 stays unmodified. Q-02 remains open.
- Q-02.P3: procedure when approval is withheld or refused. If neither owner has yet approved the concept and no partial approval exists, the concept remains in `PENDING_APPROVAL`. When one owner approves and the other has not yet pronounced, the concept moves to `PARTIALLY_APPROVED`. If either owner rejects the concept, it moves to `REJECTED`. Every rejection records the owner who performs it, the date, and the reason. A `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Reprocessing a rejected concept requires a new corrected version that keeps a reference to the previous concept and its complete history, and that again undergoes Q-02.P1 and Q-02.P2, including express approval by both owners. Approvals, rejections, declarations, and evidence of previous versions are never overwritten and are never automatically transferred to the new version. This decision does not mean the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. Q-02.P1 and Q-02.P2 stay unmodified. Q-02 remains open.
- Q-02.P4: granularity of recognition journal entries. One recognition journal entry is adopted for each initial-capital concept. Each initial concept that satisfies Q-02.P1, Q-02.P2, and Q-02.P3 and obtains express approval by both owners may generate its own recognition entry. Each entry keeps traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Different concepts are not grouped into a single recognition entry. Correction or substitution of one concept does not silently modify other concepts or their entries. Correction history and version relationships follow the already approved historical-immutability decisions. Approval of a concept does not automatically generate an entry. `APPROVED` and `POSTED` remain distinct. `POSTED` is reached only when the corresponding recognition entry exists. This decision does not mean the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. Q-02.P1, Q-02.P2, and Q-02.P3 stay unmodified. Q-02 remains open.
- Q-02.P5: acceptance criteria for supporting documents. The catalog of documents that may prove initial-capital payments is expanded. In addition to the documents already contemplated in Q-02.P1, possible evidence includes bank statements in which the charge is clearly identified, card-payment receipts, certificates issued by the payment beneficiary, signed contracts and documents that together with the corresponding documentation allow verification that the payment was made, and other verifiable documents that allow identification of the amount, date, concept, and payer. The document must allow reasonable verification that the payment was made and identification of amount, date, concept, and payer or attributed owner. A document that only proves a payment obligation does not by itself prove that the payment was made. Incomplete, ambiguous, or contradictory documents require additional review. Documents not expressly listed may be accepted through review and approval by both owners. A screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically sufficient documentary evidence. When no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence. Traceability retains the document reference, type, amount, date, concept, attributed payer, and review result. Documentary acceptance does not replace express approval by both owners and does not automatically generate an accounting journal entry. This decision does not mean the currently identified initial amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. Q-02.P1, Q-02.P2, Q-02.P3, and Q-02.P4 stay unmodified. Q-02 remains open.
- Q-02.P6: application of Q-02.P1 through Q-02.P5 to later, non-initial capital contributions. Those rules also apply to later contributions, under the approved conditions. Later contributions are subject to the documentary criteria and exceptional declaration procedure of Q-02.P1 and Q-02.P5, the review-status catalog and rules of Q-02.P2, the withheld-or-refused procedure of Q-02.P3 including a new corrected version after rejection, and one recognition journal entry per later-contribution concept under Q-02.P4. Later contributions keep their own classification and are never recorded as initial capital. Each later contribution keeps its real date, without adapting it to earlier periods. Traceability, evidence, approvals, and versions are retained, and historical records are not modified retroactively. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Approval of a later contribution does not automatically generate a recognition journal entry. `APPROVED` and `POSTED` remain distinct. This decision does not mean the currently identified initial amounts, or any later contribution, are already posted. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, and Q-02.P5 stay unmodified. Q-02 remains open.
- Q-02.P7: principles of the transition graph. The lifecycle of capital concepts must have an explicit transition graph among the Q-02.P2 states. Every transition must be defined, justified, and audited, and must document origin, destination, conditions, action, authorized actor, required evidence and approvals, history and version effects, and accounting-recognition effects. Implicit or automatic transitions that bypass the approved rules are not allowed. No transition may generate a journal entry merely because the concept reaches `APPROVED`. `POSTED` requires the corresponding recognition entry. Q-02.P3 rejection and corrected-new-version rules, historical immutability, and the prohibition on overwriting previous approvals, evidence, and decisions remain in force. This decision does not approve the candidate transitions. Q-02.P1 through Q-02.P6 stay unmodified. Approved Q-11 decisions stay unmodified. Q-02 remains open.
- T-00: creation of a capital concept. Every new capital concept is born in `DRAFT`. At creation, its nature is identified as initial capital or later contribution, and the attributed owner is identified. Creation is recorded in history and does not generate accounting recognition or a journal entry. The concept must follow the applicable rules of Q-02.P1 through Q-02.P6. T-00 is documented with the eight Q-02.P7 fields. This decision does not assign `DRAFT` to any currently identified initial concept, does not approve T-01 through T-58, and does not close Q-02. Q-02.P1 through Q-02.P7 and the approved Q-11 decisions stay unmodified.
- T-59: permanence in `PENDING_APPROVAL`. When neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Mere passage of time does not cause a status transition, create a new version, or generate a journal entry. Later approvals and rejections require explicit and audited actions. T-59 is a permanence rule, not a transition between distinct states, and is documented with the eight Q-02.P7 fields. This decision does not approve T-01 through T-58, does not assign a review status to any currently identified initial concept, and does not close Q-02. Q-02.P1 through Q-02.P7 and the approved Q-11 decisions stay unmodified.

Still required before treating official execution as fully specified:

1. **Q-02** — Remaining questions after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59, plus actual posting of the currently identified initial amounts as recognized capital. Q-02 is not closed. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. Approval of a later contribution does not by itself generate a recognition entry. Creation of a new capital concept does not generate a recognition entry. Mere passage of time does not generate a recognition entry. No currently identified initial concept that has not yet been reviewed is assigned a review status. T-00 does not assign `DRAFT` to those already identified initial concepts. Still pending: application of the approved rules to each currently identified initial concept; approval of the remaining explicit transition graph among the approved review statuses. Candidate transitions T-01 through T-58 remain PENDIENTE.  
2. **Q-22 and Q-23** — When capital is recognized, and whether a funding trail is required.  
3. **Q-07 / EQ-3** — How joint-account mortgage principal funding is recorded and linked to transfers.  
4. **EQ-5 / EQ-6** — New Beatriz capital during equalization.  
5. **Extraordinary repayments** — Interaction with the monthly difference.  
6. **Q-04** — Whether “equal” is recognized capital only, and what legal shares are, if they affect the target.  
7. **Q-09** — rate convention, schedule method, dates, fees, and the real installment amount. Q-11.P1 through Q-11.P10 are already approved. Q-11 is resolved and closed documentarily. Closing Q-11 does not approve Q-09.  
8. **Q-28 and EQ-M1** — Bank actuals versus projection; extraordinary-repayment schedule rule.  
9. **Q-06 and Q-27** — Which accounts are tracked, and how payments outside the joint account are recorded.  
10. **Q-16** — Property equity formula.  
11. **Q-24** — Opening cash and mortgage liability recipe.  
12. **Future equalization policy changes** — not approved.

Until the remaining items are answered, approved initial amounts may be stored with owner-and-concept traceability, but remaining Q-02 journal posting, official equalization execution under the approved formula, and a generated mortgage schedule must not be treated as fully specified.

Do not convert remaining unapproved domain decisions into approved ones. Approval of eligibility, of the 200.00 EUR policy, of EQ-8, of Q-11.P1 through Q-11.P10, of Q-02.P1, of Q-02.P2, of Q-02.P3, of Q-02.P4, of Q-02.P5, of Q-02.P6, of Q-02.P7, of T-00, and of T-59 does not close Q-02 and does not approve funding, extraordinary repayments, legal shares, or equity. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. Q-02.P6 does not modify, recalculate, or reopen already identified initial-capital concepts. T-00 does not assign `DRAFT` to those already identified initial concepts. No currently identified initial concept that has not yet been reviewed is assigned a review status. Candidate transitions T-01 through T-58 remain PENDIENTE. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve those remaining blockers.
