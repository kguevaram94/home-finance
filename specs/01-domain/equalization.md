# Capital Equalization

Status: **approved** for MVP equalization policy and operational rules (EQ-3, EQ-4/Q-04, EQ-5, EQ-6, EQ-7, extraordinary repayments, future policy versioning on 2026-12-25); Q-02 transition graph T-01–T-58 still pending

Revision: 2026-12-21. Initial eligible capital, the 200.00 EUR monthly net capital-difference policy, EQ-8 (applied differential limited by amortized principal and by the pending equalization balance), Q-11.P1 accounting priorities, Q-11.P2 joint determination of capital attributions, Q-11.P3 Decimal calculations with whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 last-cent inversion rule, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, Q-11.P10 HALF-UP as the general rounding mode, Q-02.P1 documentary evidence and approval of initial capital, Q-02.P2 catalog of review statuses, Q-02.P3 procedure when approval is withheld or refused, Q-02.P4 granularity of recognition journal entries, Q-02.P5 acceptance criteria for supporting documents, Q-02.P6 application of those rules to later, non-initial capital contributions, Q-02.P7 principles of the transition graph, T-00 creation of a capital concept, and T-59 permanence in `PENDING_APPROVAL` are approved. Q-11 is resolved and closed documentarily. Q-02 remains open. Remaining operational, funding, and other edge-case questions stay open. Closing Q-11 does not resolve those external blockers. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Dual approval does not by itself generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.

Objective (approved): equalize accumulated **recognized** capital of both owners.

Approved initial eligible capital: Kevin **26407.00 EUR**, Beatriz **34700.00 EUR**. Initial difference: **8293.00 EUR in favor of Beatriz** (`34700.00 − 26407.00`).

Approved Q-02.P1 records the documentary-evidence and dual-approval procedure for initial-capital recognition. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the expanded supporting-document catalog and the acceptance criteria for initial-capital payments. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5. Remaining Q-02 questions and actual posting remain pending. Until that posting occurs, journal capital may still be unposted; the approved business amounts and the approved starting difference do not change. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. `APPROVED` does not itself post recognized capital. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.

Equalization is its own layer. It is not a bank balance, not an expense settlement, not mortgage outstanding principal, and not legal ownership.

---

## 1. Definitions

| Term | Definition |
|------|------------|
| Recognized capital (owner) | Sum of CapitalContributions in status `recognized` that are marked eligible, excluding reversed amounts |
| Equalization gap / pending equalization balance | `recognized(Beatriz) − recognized(Kevin)` after initial recognition has posted |
| Closing the gap | Increasing Kevin’s recognized eligible capital relative to Beatriz until gap = 0 (**EQ-4/Q-04:** equal **recognized eligible capital** only; legal share optional and separate) |
| Monthly amortized capital `P` | Principal amortized in one ordinary monthly installment. Interest is never part of `P` |
| Pending target differential `D_target` | Pending capital-difference target for the period, in favor of Kevin. Initially `200.00` EUR. Any unapplied remainder stays pending for later periods |
| Applied differential `D_applied` | Capital difference actually applied in the period. `D_applied = min(D_target, P, G)`, where `G` is the pending equalization balance |
| Monthly capital difference | Net difference between the two owners’ monthly capital attributions. Equals `D_applied` |

Approved: only eligible capital reduces the equalization difference.

---

## 2. Initial 8293.00 EUR difference

### Approved inputs

Amounts, line-item composition, and eligibility of every listed concept are confirmed by both owners. These amounts supersede any earlier initial-contribution totals.

| Owner | Approved initial eligible capital |
|-------|-----------------------------------|
| Kevin | 26407.00 EUR |
| Beatriz | 34700.00 EUR |
| Difference | 8293.00 EUR in favor of Beatriz |
| Combined | 61107.00 EUR |

| Owner | Concept | Amount (EUR) | Eligibility | Economic group |
|-------|---------|--------------|-------------|----------------|
| Kevin | Arras | 20000.00 | Eligible initial capital | Purchase-price cash |
| Kevin | Tasación | 707.00 | Eligible initial capital | Other payment / expense |
| Kevin | Bróker hipotecario | 3000.00 | Eligible initial capital | Other payment / expense |
| Kevin | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| **Kevin total** | | **26407.00** | | |
| Beatriz | Inmobiliaria | 2700.00 | Eligible initial capital | Other payment / expense |
| Beatriz | G.N.R. (notaría y registro) | 2500.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Entrada no financiada | 8000.00 | Eligible initial capital | Purchase-price cash |
| Beatriz | ITP | 19600.00 | Eligible initial capital | Other payment / expense |
| Beatriz | Seguros del primer año | 1900.00 | Eligible initial capital | Other payment / expense |
| **Beatriz total** | | **34700.00** | | |

Traceability: each concept remains recorded by owner and concept. Do not collapse the schedule into totals only.

Purchase-price cash = 28000.00. Other payments and expenses = 33107.00. For this initial schedule, both groups are eligible initial capital because both owners approved every listed concept.

This approval is limited to the listed initial concepts. It does not make later ordinary taxes, insurance, community fees, utilities, or maintenance eligible capital.

### System handling (required)

1. Persist both owner totals and every line item by owner and concept.
2. After remaining Q-02 recognition posting, the official starting capitals are 26407.00 and 34700.00, and the official starting gap is 8293.00.
3. Do **not** post `EQUITY.CAPITAL.*` journal balances from these amounts until remaining Q-02 completion. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any recognition entry. Approved Q-02.P2: dual approval does not automatically generate a recognition entry; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: later contributions also do not post until the extended recognition procedure is complete; later contributions keep their own classification. Eligibility does not itself recognize the amounts.
4. UI may show the approved initial difference distinctly from a still-unposted recognized-capital ledger, labeled by layer.
5. After recognition posting, recompute the recognized gap from recognized eligible capital. Because every listed concept is eligible, that starting gap is 8293.00 unless a later approved correction or new recognized capital changes it.
6. These amounts are eligible initial capital. They are not legal ownership shares and not property equity (Q-04, Q-16).

### Capital recognition

Eligibility of the initial concepts is approved. Approved Q-02.P1 records the evidence and dual-approval procedure. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the supporting-document acceptance criteria. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions and does not modify, recalculate, or reopen these already identified initial-capital concepts. Official catch-up posting remains blocked on remaining Q-02 completion. Do not reclassify any listed concept as pending eligibility. The currently identified amounts are not yet posted. No currently identified initial concept that has not yet been reviewed is assigned a review status.

---

## 3. Gap calculation

```text
recognizedEligible(owner) = Σ CapitalContribution.amount
  where owner matches
    and status = recognized
    and eligible = true
    and the contribution is not reversed

gap = recognizedEligible(Beatriz) − recognizedEligible(Kevin)
```

When `gap > 0`, Beatriz is ahead by `gap`.  
When `gap = 0`, recognized eligible capitals are equal.  
When `gap < 0`, Kevin is ahead. The current objective does not expect this, but the model can represent it. The approved policy must not invert the gap by overcompensation.

The pending equalization balance is recomputed every period from current recognized eligible capital. It is not a stored duration of 42 months.

Joint-pool cash payments do not, by themselves, change the gap. Funding remains explicit (ADR-0006, CR-C). The approved monthly formula attributes amortized capital **P** (EQ-8); accounting recognition is backed by each owner’s **FundingTrail** (EQ-3), separate from 50/50 `joint_pool` expenses and interest.

---

## 4. Approved MVP policy — monthly net capital difference of 200.00 EUR

Approved: while equalization is active, the ordinary pending target differential is **200.00 EUR in favor of Kevin**.

This means:

- The ordinary monthly target is that Kevin’s capital attribution exceeds Beatriz’s by a net 200.00 EUR.
- It does **not** mean that Kevin contributes an extra 200.00 EUR and Beatriz reduces her contribution by another 200.00 EUR.
- When `P` and the pending equalization balance both allow it, the applied difference is 200.00 EUR.
- Mortgage interest is completely excluded from this calculation.
- The policy affects only attribution of amortized capital. It does not change the total installment and does not change interest.
- The 200.00 EUR difference is not a modification of the total mortgage installment.

EQ-8 is approved: the applied differential is limited by the principal actually amortized in the period, and by the pending equalization balance. The previous requirement that `P ≥ 200.00` is withdrawn.

### 4.1 Definitions for the monthly split

| Symbol | Meaning |
|--------|---------|
| `P` | Mortgage principal amortized in the period. Interest is excluded |
| `G` | Pending equalization balance at the start of the period: `recognizedEligible(Beatriz) − recognizedEligible(Kevin)` |
| `D_target` | Pending target differential. Initially `200.00` EUR |
| `D_applied` | Differential actually applied in the period |

### 4.2 Monthly distribution formula

Approved formula:

```text
D_applied = min(D_target, P)
```

`D_applied` is also limited so that it never exceeds the pending equalization balance `G`:

```text
D_applied = min(D_target, P, G)
```

Attribution:

```text
Kevin   = (P + D_applied) / 2
Beatriz = (P − D_applied) / 2
```

Therefore:

- The sum of both attributions is exactly `P`.
- `Kevin − Beatriz = D_applied`.
- Kevin’s attribution is equal to or greater than Beatriz’s.
- Interest does not participate in the split.
- Amortized capital is neither created nor destroyed.
- If `P ≥ D_target` and `G ≥ D_target`, the full pending target is applied.
- If `P < D_target`, the maximum possible differential allowed by `P` is applied.
- In a final period, `D_applied` is also limited to the actual pending equalization balance.

The old unconstrained split `(P + 200.00) / 2` and `(P − 200.00) / 2` remains valid only when `D_applied = 200.00`. It must not be applied when it would make Beatriz’s attribution negative.

### 4.3 Mandatory rules

1. Neither owner may receive a negative capital attribution.
2. The sum of the attributions must equal `P` exactly.
3. Kevin receives an attribution equal to or greater than Beatriz.
4. If `P` is equal to or greater than the pending target differential, and `G` also allows it, the full target differential is applied.
5. If `P` is below the pending target differential, the maximum possible differential allowed by `P` is applied.
6. The unapplied part is not lost. It remains pending for later periods.
7. The applied differential must never exceed the total pending equalization balance.
8. In the final period, the applied differential is also limited to the actual pending equalization balance.
9. Mortgage interest stays outside every formula in this section.
10. Decimal precision is required. Q-11.P1 accounting priorities are approved: conserve `P` exactly; avoid negative capital attributions; prevent the posted differential from inverting or exceeding pending `G`; approach the target differential as closely as possible, accepting 0.01 EUR only when mathematically inevitable. Q-11.P2 is approved: independent rounding of the two capital attributions is discarded; the attributions must be determined jointly in whole cents, sum exactly to `P`, and resolve any residual cent by an explicit allocation rule. Q-11.P3 is approved: internal monetary calculations use exact Decimal arithmetic, and official accounting records exclusively whole-cent amounts. Q-11.P4 is approved: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Q-11.P5 is approved: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Q-11.P6 is approved: residual-cent assignment alternates between Kevin and Beatriz; Kevin is the first recipient; alternation advances only when a residual cent actually needs assignment; `residual_recipient` records who received the residual in each period. Q-11.P7 is approved: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same Q-11.P6 sequence; Kevin remains the first recipient; tie resolution and residual assignment belong to the same accounting event; one residual consumes a single alternation turn; periods without a residual do not consume or modify the turn. Q-11.P8 is approved: if the pending cent can be assigned without inverting equalization, it is assigned respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules; if assigning the last cent would invert equalization, the close is not forced and the cent remains pending; if no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P9 is approved: residuals of 50/50 capital and expense splits use independent alternating sequences, each starting with Kevin, each advancing only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P9 is not used to modify EQ-8 or the 200.00 EUR monthly target. Q-11.P10 is approved: HALF-UP is the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for these equalization attributions; Kevin’s and Beatriz’s capital attributions are not independently rounded. Intermediate calculations keep exact Decimal arithmetic. Historical period figures keep the amounts and rounding-policy version with which they were generated. Q-11 is resolved and closed documentarily. Closing Q-11 does not authorize execution while Q-02, funding, and recognition timing remain open.

### 4.4 Pending target and unapplied remainder

`D_target` starts at `200.00` EUR.

For each period:

```text
D_target_effective = min(D_target, G)
D_applied          = min(D_target_effective, P)
unapplied          = D_target_effective − D_applied
```

The unapplied remainder stays pending for later periods. It is not written off.

While equalization remains active, the ordinary monthly target of `200.00` EUR continues. A later period’s pending target is therefore the still-unapplied remainder plus the ordinary monthly target, limited by the remaining equalization balance:

```text
D_target_next = min(unapplied + 200.00, G_after)
```

When `G_after = 0`, the pending target becomes `0.00` and equalization of that starting gap is complete.

`D_applied` never exceeds `G`. Overcompensation that would invert the gap is forbidden.

### 4.5 Last period

The last period is limited to the actual pending equalization balance.

Example on the baseline path, after 41 ordinary months with `P ≥ 200.00` every month and no new initial contributions, extraordinary repayments, or other capital adjustments:

```text
8293.00 − (41 × 200.00) = 93.00
```

Month 42 then uses pending balance `93.00`, which is below `200.00`:

```text
D_target  = 93.00
D_applied = min(93.00, P, 93.00)
Kevin     = (P + D_applied) / 2
Beatriz   = (P − D_applied) / 2
```

If that final month has synthetic `P = 800.00`:

```text
D_applied = 93.00
Kevin     = (800.00 + 93.00) / 2 = 446.50
Beatriz   = (800.00 − 93.00) / 2 = 353.50
sum       = 800.00
```

After that period, both owners have the same accumulated recognized capital, provided `P ≥ 93.00` and no other capital event changed the gap.

If the final month has synthetic `P = 50.00` while `G = 93.00`:

```text
D_applied = min(93.00, 50.00, 93.00) = 50.00
Kevin     = 50.00
Beatriz   = 0.00
unapplied = 43.00, still pending
G after   = 43.00
```

### 4.6 Duration is an estimate, not a stored term

```text
8293.00 / 200.00 = 41.465 months
```

Baseline estimate, assuming every ordinary month has `P ≥ D_target`, and assuming no new initial contributions, extraordinary repayments, or other capital adjustments:

- 41 months at a 200.00 EUR differential;
- 93.00 EUR remaining after those 41 months;
- month 42 at a 93.00 EUR differential.

If a month applies less than its pending target because `P` is smaller, the pending equalization balance decreases only by `D_applied`. The unapplied remainder stays pending, and the duration estimate is recomputed. The system must calculate the pending equalization balance in each period. It must not store 42 months as a fixed, immutable duration.

### 4.7 Related rules approved 2026-12-25

| ID | Rule |
|----|------|
| **EQ-5 / EQ-6** | Beatriz may contribute during Kevin’s catch-up. New recognized Beatriz capital **increases `G` dynamically**. Monthly **`D_target` stays 200.00 EUR** until `G = 0`. |
| **EQ-7** | Policy suggestions require **manual confirmation**; never auto-post. |
| **Extraordinary repayments** | CR-C + Q-02.P6; adjust recognized capital; recompute `G` on `POSTED`; **not** part of ordinary monthly `D_applied`. |
| **EQ-3** | Monthly attribution uses EQ-8 on `P`; recognition via **FundingTrail** (ADR-0010). |
| **Q-04** | Target is equal **recognized eligible capital**; `legalSharePercent` optional metadata only. |
| **Future policy** | Changes via versioned **`EqualizationPolicy`** records; no retroactive recalculation. |

Still open: **Q-02 operational posting** of each initial concept (transition graph **T-01–T-58** approved 2026-12-25). Q-11 remains closed documentarily.

---

## 5. Policy catalog (future changes only)

The approved MVP mechanism is the 200.00 EUR monthly net capital difference in section 4. The catalog below remains available for later policies. **Approved 2026-12-25:** future changes use versioned, effective-dated `EqualizationPolicy` records with immutable history (apply forward only).

Implementers must not hardcode 100% of principal, a silent 50/50 catch-up, or any unapproved formula.

Policies size capital attribution. They do not move cash by themselves.

### Policy P1 — Fixed monthly additional capital contribution

| Field | Description |
|-------|-------------|
| `monthlyAmount` | Fixed EUR amount of extra eligible capital associated with Kevin each month |
| `effectiveFrom` | Start month |
| `until` | Optional end date or until gap = 0 |

Not the approved MVP mechanism. The approved difference is the net gap between the two owners’ monthly capital attributions, not an extra Kevin-only cash contribution independent of `P`.

### Policy P2 — Additional percentage of monthly principal

Not approved for MVP.

### Policy P3 — Manual contribution amounts

Manual recording of other eligible capital remains a capital-contribution concern. It is not a substitute for the approved monthly formula.

### Policy P4 — Calculated contribution to reach a target date

Not approved for MVP. The 42-month estimate is not a P4 target-date policy.

---

## 6. What policies do not decide

Policies do not:

- Change expense allocation 50/50 rules
- Auto-attribute joint-account payments as capital
- Bypass remaining Q-02 documentary evidence and approval for posting initial recognition. Approved Q-02.P1 forbids a recognition entry before evidence or an identified declaration and both owners’ approvals
- Alter legal ownership share (Q-04)
- Create an expense settlement balance (Q-21)
- Convert mortgage interest into capital
- Change the total mortgage installment

---

## 7. EqualizationEntry usage

| Kind | When |
|------|------|
| `initial_gap_declared` | Seed the approved 8293.00 starting difference from approved initial eligible capital; keep labeled until remaining Q-02 posting if journal capital is not yet recognized |
| `recognition` | Declared → recognized changed the basis |
| `eligible_capital_posted` | New recognized eligible capital for either owner |
| `policy_assessment` | Period attribution under the active policy; non-cash |
| `manual_note` | Human explanation |

Cash still moves via Transactions. Capital moves via CapitalContribution + journal.

Each entry stores snapshots: Kevin recognized eligible, Beatriz recognized eligible, `gapAfter`.

---

## 8. Worked examples

`P` values below are **synthetic**. The real monthly principal remains unknown (Q-09).

### 8.1 Approved starting difference

```text
Kevin approved initial eligible capital    = 26407.00
Beatriz approved initial eligible capital  = 34700.00
starting gap                               = 8293.00
```

After remaining Q-02 posting, the official gap starts at 8293.00. Eligibility is no longer a reason for the official gap to differ from 8293.00. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not themselves perform that posting. Dual approval does not automatically generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.

### 8.2 Ordinary month with synthetic P = 800.00

```text
D_target  = 200.00
D_applied = min(200.00, 800.00) = 200.00
Kevin     = (800.00 + 200.00) / 2 = 500.00
Beatriz   = (800.00 − 200.00) / 2 = 300.00
sum       = 800.00
difference = 200.00
```

If the starting gap is 8293.00 and no other recognized capital changes:

```text
gap after this month = 8293.00 − 200.00 = 8093.00
```

Interest on the same installment remains an expense and is excluded from this split.

Incorrect interpretation: Kevin +200.00 and Beatriz −200.00. That would be a 400.00 difference and is not the approved policy.

### 8.3 Duration estimate

```text
8293.00 / 200.00 = 41.465
41 × 200.00 = 8200.00
8293.00 − 8200.00 = 93.00
```

### 8.4 Final month with remaining gap 93.00 and synthetic P = 800.00

The pending equalization balance is below 200.00 EUR.

```text
D_target  = 93.00
D_applied = min(93.00, 800.00, 93.00) = 93.00
Kevin     = (800.00 + 93.00) / 2 = 446.50
Beatriz   = (800.00 − 93.00) / 2 = 353.50
sum       = 800.00
difference = 93.00
```

### 8.5 Applied differential limited by synthetic P

Approved EQ-8 examples. `D_target = 200.00` and the pending equalization balance is at least 200.00.

| P | D_applied | Kevin | Beatriz |
|---:|----------:|------:|--------:|
| 300.00 | 200.00 | 250.00 | 50.00 |
| 200.00 | 200.00 | 200.00 | 0.00 |
| 150.00 | 150.00 | 150.00 | 0.00 |
| 100.00 | 100.00 | 100.00 | 0.00 |

Worked case for synthetic `P = 150.00`:

```text
D_applied = min(200.00, 150.00) = 150.00
Kevin     = (150.00 + 150.00) / 2 = 150.00
Beatriz   = (150.00 − 150.00) / 2 = 0.00
sum       = 150.00
unapplied = 50.00, remains pending for later periods
```

The old unconstrained result `Beatriz = (150.00 − 200.00) / 2 = −25.00` is forbidden.

### 8.5.1 Carry-forward after a limited month

Synthetic continuation after section 8.5, starting gap still large enough:

```text
previous unapplied     = 50.00
ordinary monthly target = 200.00
D_target               = 250.00
P                      = 800.00
D_applied              = min(250.00, 800.00) = 250.00
Kevin                  = (800.00 + 250.00) / 2 = 525.00
Beatriz                = (800.00 − 250.00) / 2 = 275.00
```

The previously unapplied 50.00 is applied in the later period. It is not written off.

### 8.6 Joint mortgage principal without funding attribution

Monthly principal `P` paid from joint, `fundingMode = joint_pool`.

```text
Mortgage liability decreases by P.
Recognized capital unchanged until funding and recognition rules allow attribution.
Gap unchanged while capital remains unrecognized.
Ownership unchanged.
```

The approved 200.00 EUR formula does not authorize inferring capital funding from the joint account.

### 8.7 Extraordinary repayment

Beatriz funds extraordinary repayment `R` and it is recognized.

```text
Liability decreases by R.
Beatriz capital increases by R, subject to pending funding and recognition rules.
Gap increases by R if Beatriz was ahead.
```

`R` is not automatically part of the monthly 200.00 EUR differential. Treatment of extraordinary repayments during equalization remains pending.

### 8.8 Conservation

For any approved month:

```text
(P + D_applied) / 2 + (P − D_applied) / 2 = P
```

No capital is created or destroyed by the split.

---

## 9. Clarifications still required

| ID | Question | Why |
|----|----------|-----|
| **Q-02** | Remaining documentary and posting questions after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 | Eligibility is approved; Q-02.P1 records the evidence and dual-approval procedure; Q-02.P2 records the review-status catalog; Q-02.P3 records the withheld-or-refused procedure; Q-02.P4 records one recognition journal entry per initial-capital concept; Q-02.P5 records the supporting-document acceptance criteria; Q-02.P6 applies those rules also to later, non-initial capital contributions; Q-02.P7 requires the transition graph; T-00 and T-59 are approved; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md; Q-02 is not closed; the currently identified amounts are not posted |
| **EQ-4 / Q-04** | Does equalization target equality of recognized eligible capital only, or also legal ownership %? | Scope of “equal”; legal shares remain unspecified |
| **EQ-5** | When Beatriz also funds principal or other new capital during equalization, how does the gap and remaining duration change? | Explicitly not approved by the 200.00 EUR policy |
| **EQ-6** | Should recognition of Beatriz capital during catch-up be gated? | Workflow |
| **EQ-7** | May a suggested policy amount post automatically, or always confirm manually? | Control / audit |
| **Q-07 / Q-22 / Q-23** | How is monthly `P` funded and recognized when cash left a joint or personal account? | Funding must stay explicit |
| **Extraordinary repayments** | Do they change `P`, sit outside `D`, or require a separate attribution rule? | Must not be absorbed silently into the monthly difference |
| **Future policy changes** | May the 200.00 EUR difference later change? | Historical rules must not be overwritten |

Resolved by this revision: Q-01 / EQ-1 MVP mechanism; Q-03 / EQ-2 eligibility of every listed initial concept; approved starting amounts and 8293.00 difference; EQ-8 applied differential limited by `P` and by the pending equalization balance; Q-11.P1 accounting priorities for rounding conflicts; Q-11.P2 joint determination of capital attributions; Q-11.P3 Decimal calculations with whole-cent official accounting; Q-11.P4 period traceability; Q-11.P5 last-cent inversion rule; Q-11.P6 alternating residual-cent assignment; Q-11.P7 resolution of equally close cent-pair ties; Q-11.P8 treatment of pending 0.01 EUR differentials; Q-11.P9 residuals in 50/50 splits; Q-11.P10 HALF-UP as the general rounding mode; Q-02.P1 documentary evidence and approval of initial capital; Q-02.P2 catalog of review statuses; Q-02.P3 procedure when approval is withheld or refused; Q-02.P4 granularity of recognition journal entries; Q-02.P5 acceptance criteria for supporting documents; Q-02.P6 application of those rules to later, non-initial capital contributions; Q-02.P7 principles of the transition graph; T-00 creation of a capital concept; T-59 permanence in `PENDING_APPROVAL`. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, recognition timing, or the other clarifications still required in section 9. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not close Q-02. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.

---

## 10. Implementation gate

Equalization **tracking** of the approved starting difference and of recognized capital can be specified now.

Equalization **execution** of the approved formula remains blocked on the still-open items in section 9, especially remaining Q-02 posting and funding/recognition timing. EQ-8 is approved and is no longer a blocker. Q-11.P1 through Q-11.P10 are approved. Q-11 is resolved and closed documentarily. Closing Q-11 does not by itself authorize execution. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not by themselves authorize execution.

Until those remaining answers exist, feature `specs/02-features/10-equalization` remains blocked for mechanism code. Recording a manual eligible contribution is a capital-contribution concern and still requires funding, recognition, and no double-counting.
