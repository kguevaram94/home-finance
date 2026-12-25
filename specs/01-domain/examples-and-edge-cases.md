# Examples and Edge Cases

Status: **proposed** — illustrative, with approved initial capital, the 200.00 EUR monthly difference, and EQ-8 recorded on 2026-12-21.

All EUR amounts use 2 decimal places. Approved Q-11.P3 requires official accounting to record exclusively whole-cent amounts. Approved Q-11.P4 requires each equalization period to retain the posted traceability fields. Approved Q-11.P5 keeps the pending equalization balance open when posting the last cent would invert equalization. Approved Q-11.P6 assigns a residual cent by alternation between Kevin and Beatriz, with Kevin as the first recipient. Approved Q-11.P7 resolves equally close whole-cent attribution-pair ties with that same sequence, and one residual consumes one turn. Approved Q-11.P8 treats pending 0.01 EUR differentials: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending; a 0.01 EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures. Approved Q-11.P9 assigns residuals of 50/50 capital and expense splits with independent alternating sequences, each starting with Kevin, each advancing only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Approved Q-11.P10 chooses HALF-UP as the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, or Q-09. Approved Q-02.P1 records documentary evidence and dual approval of initial capital. Approved Q-02.P2 records the review-status catalog. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the supporting-document acceptance criteria. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions. Approved Q-02.P7 requires an explicit, justified, and audited transition graph among the review statuses and does not itself approve the candidate transitions (now approved as T-01 through T-58 on 2026-12-25). Approved T-00 records that a newly created capital concept is born in `DRAFT` and that creation does not generate a journal entry. Approved T-59 records permanence in `PENDING_APPROVAL` and that mere passage of time does not change status, create a version, or generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. None of those decisions closes Q-02.

**Mortgage installment amounts are unknown (Q-09).** Examples that mention a mortgage payment use symbols `I` (interest), `P` (principal), and bank debit `I+P`. Synthetic cash amounts such as `90.00` or `100.00` are labeled examples, not household facts.

Approved initial eligible-capital figures (`26407.00`, `34700.00`, `8293.00`) are product inputs. Eligibility of every listed concept is approved. Journal recognition posting remains gated on remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those currently identified amounts are already posted. Declared figures (`252000.00`, `280000.00`, `315000.00`) remain product inputs. Real monthly principal `P` remains unknown (Q-09); any `P` used below is synthetic.

---

## 1. Joint utilities payment (no capital)

**Synthetic facts:** Joint account pays 90.00 EUR community fee.

| Layer | Result |
|-------|--------|
| Bank movement | Debit 90.00 on joint BankAccount |
| Household expense | 90.00 `community` |
| Allocation | 50/50 → Kevin 45.00 / Beatriz 45.00 |
| Mortgage interest | Unchanged |
| Mortgage principal | Unchanged |
| Capital | Unchanged |
| Ownership | Unchanged / unspecified |
| Equalization gap | Unchanged |

**Edge:** amount 90.01 → approved Q-11.P9 assigns the residual cent with the independent 50/50 expense sequence. If this is the first expense residual, Kevin receives 45.01 and Beatriz 45.00. If the previous expense residual went to Kevin, Beatriz receives 45.01 and Kevin 45.00. An exact 90.00 split does not consume or modify that turn. This expense residual does not advance the 50/50 capital sequence or the Q-11.P6 / Q-11.P7 equalization sequence.

---

## 2. Mortgage installment without capital attribution

**Facts:** Joint account debit `I+P`. Funding of principal not attributed.

| Split | Amount | Treatment | Funding | Layer effects |
|-------|--------|-----------|---------|---------------|
| Interest | I | `mortgage_interest` | `joint_pool` | Expense; 50/50 allocation; never capital |
| Principal | P | `mortgage_principal` | `unattributed` | Liability −P; no eligible capital |

Journal cash posting: Dr expense I, Dr mortgage liability P, Cr bank I+P.

| Layer | Result |
|-------|--------|
| Bank | −(I+P) |
| Expenses / interest | +I, shared 50/50 |
| Principal outstanding | −P |
| Capital | Unchanged |
| Ownership | Unchanged |
| Equalization | Unchanged |

---

## 3. Same installment, Kevin funds principal

Principal split funding = Kevin, and recognition is allowed under the future CR decision.

| Layer | Result |
|-------|--------|
| Bank | −(I+P) |
| Interest expense | +I, shared 50/50 |
| Principal outstanding | −P |
| Kevin eligible capital | +P after recognition |
| Beatriz capital | Unchanged |
| Ownership | Unchanged |
| Equalization gap | Decreases by P if Kevin’s recognized capital increases by P |

**Anti-example:** the system must not credit Beatriz `P/2` capital because the account is joint.

---

## 4. Split principal funding

Principal `P = 100.00` synthetic: Kevin 60.00, Beatriz 40.00. Both recognized.

| Owner | Eligible capital Δ |
|-------|--------------------|
| Kevin | +60.00 |
| Beatriz | +40.00 |
| Gap Δ | −60.00 + 40.00 = −20.00 |

Liability decreases by 100.00. Interest is independent and remains 50/50.

---

## 5. Initial contributions and starting gap

| Owner | Approved initial eligible capital | Status |
|-------|-----------------------------------|--------|
| Kevin | 26407.00 | eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; journal recognition waits for remaining Q-02 completion |
| Beatriz | 34700.00 | eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; journal recognition waits for remaining Q-02 completion |

Starting difference = 8293.00. After remaining Q-02 posting, recognized capital accounts are 26407.00 and 34700.00 and the official gap is 8293.00. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those amounts are already posted.

Approved line items, all eligible initial capital: Kevin arras 20000.00, tasación 707.00, bróker hipotecario 3000.00, inmobiliaria 2700.00. Beatriz inmobiliaria 2700.00, G.N.R. 2500.00, entrada no financiada 8000.00, ITP 19600.00, seguros del primer año 1900.00.

```text
26407.00 + 34700.00 = 61107.00
34700.00 − 26407.00 = 8293.00
20000.00 + 8000.00 = 28000.00 purchase-price cash
280000.00 − 252000.00 = 28000.00
Other payments and expenses = 33107.00
```

Both the 28000.00 purchase-price cash and the 33107.00 other payments are eligible initial capital because every listed concept was approved. They are not legal ownership and not property equity.

EqualizationEntry `recognition` records the change to posted recognized capital after remaining Q-02 completion. Approved Q-02.P1 requires evidence or an identified declaration and both owners’ approvals before that recognition entry. Approved Q-02.P2: dual approval does not automatically generate that entry. Approved Q-02.P4: recognition posts one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate that entry.

---

## 6. Approved monthly capital-difference examples

Assume official starting gap = 8293.00 after remaining Q-02 posting of the approved initials. Synthetic `P` values are illustrations, not bank facts. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not authorize that posting.

### Ordinary month, synthetic P = 800.00, D_target = 200.00

```text
D_applied           = min(200.00, 800.00) = 200.00
Kevin attribution   = (800.00 + 200.00) / 2 = 500.00
Beatriz attribution = (800.00 − 200.00) / 2 = 300.00
sum                 = 800.00
difference          = 200.00
gap after month     = 8293.00 − 200.00 = 8093.00
```

Incorrect: Kevin +200.00 and Beatriz −200.00. That would be a 400.00 difference.

Interest on the same installment is excluded and remains a 50/50 expense.

### Duration estimate

```text
8293.00 / 200.00 = 41.465
41 × 200.00 = 8200.00
remainder   = 93.00
```

Month 42 uses `D_target = 93.00`, not 200.00. The system recomputes the remaining balance each period and does not store 42 as a fixed duration.

### Final month, remaining gap 93.00, synthetic P = 800.00

The pending equalization balance is below 200.00 EUR.

```text
D_target  = 93.00
D_applied = min(93.00, 800.00, 93.00) = 93.00
Kevin     = (800.00 + 93.00) / 2 = 446.50
Beatriz   = (800.00 − 93.00) / 2 = 353.50
```

### Applied differential limited by synthetic P

Approved EQ-8 examples. `D_target = 200.00` and the pending equalization balance is at least 200.00.

| P | D_applied | Kevin | Beatriz |
|---:|----------:|------:|--------:|
| 300.00 | 200.00 | 250.00 | 50.00 |
| 200.00 | 200.00 | 200.00 | 0.00 |
| 150.00 | 150.00 | 150.00 | 0.00 |
| 100.00 | 100.00 | 100.00 | 0.00 |

```text
P = 150.00
D_applied = min(200.00, 150.00) = 150.00
Kevin     = 150.00
Beatriz   = 0.00
unapplied = 50.00, remains pending for later periods
```

The old unconstrained result `Beatriz = (150.00 − 200.00) / 2 = −25.00` is forbidden. Negative attribution is forbidden.

### Conservation

```text
(P + D_applied) / 2 + (P − D_applied) / 2 = P
```

---

## 7. Transfer into joint, then pay mortgage (double-count trap)

1. Kevin transfers amount `P` into joint (`owner_transfer_in`).
2. Mortgage principal `P` is paid, funding Kevin.

**Correct:** capital recognized once, according to the approved CR model, with a funding trail if CR-C is chosen.  
**Incorrect:** +P on transfer and +P on principal.

Until Q-22 is answered, neither automatic recognition path is implemented.

---

## 8. Extraordinary repayment

Beatriz funds extraordinary principal `R` (synthetic). Recognition allowed.

| Layer | Result |
|-------|--------|
| Bank | −R, on the paying tracked account |
| Mortgage liability | −R |
| Beatriz eligible capital | +R |
| Future schedule | Recomputed after EQ-M1 |
| Gap | Increases by R if Beatriz was ahead |
| Ownership | Unchanged |
| Expenses | Unchanged, unless a fee is classified separately |

---

## 9. Reversal after reconcile

Utilities 90.00 reconciled, then discovered to be home insurance.

1. Do not delete the Transaction.
2. Adjusting entry: move 90.00 from `EXP.community` to `EXP.home_insurance`.
3. Replace AllocationApplication with a correcting application under the insurance rule (still 50/50 by default).
4. AuditLog reason: misclassified category.
5. Capital, principal, ownership, and equalization unchanged.

---

## 10. Income is not capital

Synthetic inflow 300.00 to the joint account, classified as income.

| Layer | Result |
|-------|--------|
| Bank | +300.00 |
| Income | +300.00 |
| Capital | Unchanged |
| Equalization | Unchanged |

Reclassifying that inflow as an eligible capital contribution requires explicit classification, funding owner, and recognition.

---

## 11. Ownership remains unspecified

No payment, contribution, or 50/50 expense rule writes a legal share.

Reports show legal ownership as unspecified until Q-04. Capital totals must not be labeled as ownership percentages.

A display such as “Kevin 43% / Beatriz 57%” derived from `26407 / 61107` is forbidden. Those approved initial capital amounts are not approved ownership shares.

---

## 12. Seven-layer snapshot after one joint mortgage payment

Starting from approved initial eligible capital not yet posted under remaining Q-02 completion, and starting difference 8293.00:

| Layer | After unattributed installment `I+P` |
|-------|--------------------------------------|
| Bank | Decreased by I+P |
| Expenses | Interest I recorded |
| Interest | I, allocated 50/50; never capital |
| Principal outstanding | Decreased by P from 252000.00 opening, once opening liability exists |
| Capital recognized | Unchanged until funding and recognition rules allow attribution |
| Ownership | Unspecified |
| Equalization | Starting difference 8293.00; posted recognized gap unchanged while capital remains unposted |

---

## 13. Edge case matrix

| Edge case | Expected behavior |
|-----------|-------------------|
| Joint payment, no funding set, user tries to mark eligible capital | Reject; require funding owner |
| 50/50 allocation rule edited in place for last year | Forbidden; new rule with future `effectiveFrom` only |
| Duplicate CSV import | Second import detected; no new Transactions |
| Mortgage interest under unconfirmed monthly/12, with or without pre-rounded rate | Apply the approved Q-09 rate convention when chosen, then convert to cents with approved Q-11.P10 HALF-UP; persist cents; do not treat 430.50 as bank-confirmed |
| Zero-amount split | Reject |
| Splits sum 99.99 for a 100.00 transaction | Reject post |
| Initial-capital recognition without documentary evidence and without an identified exceptional declaration | Reject recognition (approved Q-02.P1). A declaration without a document must be identified as lacking documentary evidence and must never be presented as documentary evidence |
| Initial-capital recognition before both Kevin and Beatriz approvals | Reject recognition (approved Q-02.P1). Eligibility does not imply accounting recognition |
| Both owners have approved an initial-capital concept, and no recognition journal entry has been generated | Concept may be `APPROVED`; it is not `POSTED`. Dual approval does not automatically generate a recognition entry (approved Q-02.P2) |
| Silent overwrite of a previous initial-capital approval, declaration, evidence, or decision | Forbidden (approved Q-02.P2). Corrections preserve history; a substituted concept is `SUPERSEDED` and keeps a reference to the replacing version |
| Neither owner has approved an initial-capital concept and no partial approval exists | Concept remains `PENDING_APPROVAL` (approved Q-02.P3) |
| One owner has approved an initial-capital concept and the other has not yet pronounced | Concept moves to `PARTIALLY_APPROVED` (approved Q-02.P3) |
| Either owner rejects an initial-capital concept | Concept moves to `REJECTED`. The rejection records the owner, date, and reason. The concept cannot generate any journal entry (approved Q-02.P3) |
| Reprocessing a rejected initial-capital concept | Create a new corrected version that keeps a reference to the previous concept and its complete history. The new version again undergoes Q-02.P1 and Q-02.P2, including express approval by both owners. Previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred (approved Q-02.P3) |
| Two different initial-capital concepts grouped into one recognition journal entry | Forbidden (approved Q-02.P4). Each qualifying concept may generate its own recognition entry, and that entry keeps traceability to origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals |
| Correction or substitution of one initial-capital concept silently changing another concept or its recognition entry | Forbidden (approved Q-02.P4). History of corrections and version relationships follows the already approved historical-immutability decisions |
| Approval of an initial-capital concept treated as `POSTED` before the corresponding recognition entry exists | Forbidden (approved Q-02.P2 and Q-02.P4). `APPROVED` and `POSTED` remain distinct |
| Initial-capital document that only proves a payment obligation | Not sufficient by itself to prove that the payment was made (approved Q-02.P5). Additional review is required |
| Initial-capital screenshot, personal note, or unilateral statement that does not allow verification of the payment | Not automatically sufficient documentary evidence (approved Q-02.P5). When no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence |
| Documentary acceptance of an initial-capital supporting document without express approval by both owners | Does not replace dual approval and does not automatically generate a recognition journal entry (approved Q-02.P5) |
| Later, non-initial capital contribution recorded as initial capital | Forbidden (approved Q-02.P6). Later contributions keep their own classification |
| Later capital contribution dated into an earlier period instead of its real date | Forbidden (approved Q-02.P6). Each later contribution keeps its real date |
| Approval of a later capital contribution treated as already posted | Forbidden (approved Q-02.P6). Approval does not automatically generate a recognition entry; `APPROVED` and `POSTED` remain distinct |
| Extension of Q-02.P1 through Q-02.P5 to later contributions used to modify, recalculate, or reopen already identified initial-capital concepts | Forbidden (approved Q-02.P6) |
| Remaining candidate review-status transition T-01 through T-58 treated as an approved rule | Forbidden without owner approval. T-00, T-59, and T-01 through T-58 are approved (2026-12-21 and 2026-12-25); see [capital-concept-transition-graph.md](capital-concept-transition-graph.md) |
| Creation of a new capital concept treated as accounting recognition or as already posted | Forbidden (approved T-00). Creation is born in `DRAFT` and does not generate a journal entry |
| Mere passage of time changing a `PENDING_APPROVAL` concept, creating a new version, or generating a journal entry | Forbidden (approved T-59). Later approvals and rejections require explicit and audited actions |
| Currently identified initial concept assigned `DRAFT` merely because T-00 is approved | Forbidden. T-00 does not assign a review status to those already identified initial concepts |
| Journal entry generated merely because a capital concept reaches `APPROVED` | Forbidden (approved Q-02.P2, Q-02.P4, and Q-02.P7). `POSTED` requires the corresponding recognition entry |
| Gap display uses unposted initial amounts while UI says official recognized capital | Forbidden; label approved starting difference vs posted recognized capital |
| Monthly attribution with synthetic P < 200.00 | Apply `D_applied = min(D_target, P, G)`; never post negative capital; unapplied remainder stays pending |
| Last equalization month still uses 200.00 when remaining gap is 93.00 | Forbidden; last period uses the actual remaining balance |
| Pending 0.01 EUR differential that can be assigned without inverting equalization | Assign the pending cent under approved Q-11.P8, respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules |
| Assigning the last 0.01 EUR cent would invert equalization | Do not force the close; the cent remains pending (approved Q-11.P5 and Q-11.P8) |
| No later operation can resolve a remaining 0.01 EUR balance | Leave the 0.01 EUR balance open; no artificial adjustment and no tolerance close (approved Q-11.P8) |
| Odd-cent 50/50 expense split | Assign the residual with the approved Q-11.P9 expense sequence, starting with Kevin; an exact split does not consume the turn |
| Odd-cent 50/50 capital split | Assign the residual with the approved Q-11.P9 capital sequence, starting with Kevin; independent of the expense sequence and of the Q-11.P6 / Q-11.P7 equalization sequence |
| Extraordinary repayment automatically added to the 200.00 monthly difference | Forbidden; follow existing funding and attribution rules; interaction remains pending |
| Legal ownership inferred from capital | Forbidden; legal share unspecified (Q-04) |
| Equity shown as valuation − mortgage automatically | Forbidden until Q-16 |
| Invented monthly installment seeded as 1200.00 or any other figure | Forbidden; Q-09 |
| Opening bank cash set equal to confirmed contributions | Forbidden; cash comes from statements |
| Policy suggestion auto-posted | Forbidden unless EQ-7 later allows it |
| Personal payment of mortgage with no tracked account and no evidence | Cannot recognize capital; Q-06 / Q-27 |
