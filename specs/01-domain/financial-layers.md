# Financial Layers

Status: **proposed**, with approved initial eligible capital and EQ-8 recorded on 2026-12-21

Home Finance must keep seven financial layers distinct. Each layer answers a different question, has a different source of truth, and produces a different balance. Reports may display them side by side. They must never be added, substituted, or inferred from one another.

---

## 1. The seven layers

| Layer | Question answered | Source of truth | Typical balance |
|-------|-------------------|-----------------|-----------------|
| **Bank movements** | What cash entered or left a tracked account? | `Transaction` + journal `ASSET.BANK.*` | Bank balance |
| **Household expenses** | What costs were incurred, and how are they shared? | `TransactionSplit` + `ExpenseCategory` + `AllocationRule` | Expense totals and owner analytic shares |
| **Mortgage interest** | What borrowing cost was paid? | Mortgage split + `EXP.mortgage_interest` | Interest paid; allocated 50/50 by default |
| **Mortgage principal** | How much loan principal was repaid, and what remains? | Mortgage split + `LIAB.MORTGAGE.*` | Outstanding principal |
| **Capital contributions** | Which recognized amounts count as an owner’s capital? | `CapitalContribution` + `EQUITY.CAPITAL.*` | Recognized eligible capital per owner |
| **Ownership** | What legal title share does each owner hold? | `PropertyOwner.legalSharePercent` | Unspecified until Q-04 |
| **Internal equalization** | How far are owners from equal recognized eligible capital? | Derived from recognized eligible capital | Equalization gap |

Related but separate concepts:

| Concept | Role |
|---------|------|
| Funding attribution | Whose money paid a split; required before capital credit |
| Expense allocation | Who bears an expense; reporting share, not capital |
| Property equity | Economic interest in the property; formula blocked on Q-16 |
| Joint pool | Shared cash; a cash vessel, not an owner |

---

## 2. Separation rules

1. A bank debit reduces cash. It does not, by itself, create expense, principal, capital, ownership, or equalization effects.
2. An expense allocation of 50/50 shares cost. It does not create capital and does not change ownership.
3. Mortgage interest is an expense. It is ineligible capital.
4. Mortgage principal reduces outstanding loan principal. Monthly amortized capital `P` is attributed under the approved equalization formula only after funding and recognition rules allow it. Interest never becomes capital.
5. A capital contribution changes recognized capital after recognition. It does not rewrite bank history.
6. Legal ownership percentages remain empty until an approved agreement is recorded. Capital ratios and expense shares are not ownership.
7. The equalization gap is `recognizedEligible(Beatriz) − recognizedEligible(Kevin)`. It is not a bank balance, not an expense settlement, and not an ownership percentage.
8. Transfers between accounts move cash. They create neither income nor expense.
9. Recognized capital, household expenses, interest, bank movements, and legal ownership of the property stay separate. Approved initial eligible capital is not an ownership percentage and not an equity formula.

---

## 3. One mortgage payment, seven views

A joint-account mortgage debit is one cash event. After classification it produces several independent views.

**Bank movement**

- Joint account cash decreases by the bank amount.

**Mortgage interest**

- The interest portion is an expense.
- Default allocation: Kevin 50%, Beatriz 50%.
- Eligible capital: never.

**Mortgage principal**

- Outstanding mortgage liability decreases by the principal portion.
- This paydown is a loan fact. It is not yet an owner capital fact.

**Household expenses**

- Interest (and any classified fees) enter expense reports.
- Principal does not enter expense reports.

**Capital contributions**

- If principal funding is `unattributed` or `joint_pool`, recognized capital is unchanged until funding rules allow attribution.
- The approved monthly equalization formula attributes amortized capital `P` as Kevin `(P + D_applied) / 2` and Beatriz `(P − D_applied) / 2`.
- `D_target` starts at 200.00 EUR. `D_applied = min(D_target, P)`, and `D_applied` also never exceeds the pending equalization balance.
- That attribution does not change the installment total or the interest split. Interest is excluded from `P`.
- Cash funding of `P` from joint or personal accounts remains a pending explicit-funding question. A joint payment does not identify the capital funder.

**Ownership**

- Unchanged. A payment does not alter legal title.

**Internal equalization**

- Unchanged unless recognized eligible capital of either owner changes.

---

## 4. What each layer is allowed to change

| Event | Bank | Expense | Interest | Principal outstanding | Capital | Ownership | Equalization |
|-------|------|---------|----------|-----------------------|---------|-----------|--------------|
| Unclassified joint debit | Yes | No | No | No | No | No | No |
| Utilities paid from joint, 50/50 | Yes | Yes | No | No | No | No | No |
| Mortgage interest portion | Yes | Yes | Yes | No | No | No | No |
| Mortgage principal, unattributed | Yes | No | No | Yes | No | No | No |
| Mortgage principal, owner-funded and recognized | Yes | No | No | Yes | Yes | No | Yes |
| Owner transfer into joint | Yes | No | No | No | Only if classified and recognized as capital | No | Only if recognized eligible capital changes |
| Approved initial eligible capital recorded | No | No | No | No | Eligible amounts recorded; journal recognition waits for remaining Q-02 completion after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 | No | Starting difference 8293.00 |
| Initial contribution recognized after remaining Q-02 completion | No (unless a bank event exists) | No | No | No | Yes, Kevin 26407.00 and Beatriz 34700.00 | No | Official gap 8293.00 |
| Extraordinary principal, owner-funded | Yes | No | No | Yes | Yes if recognized | No | Yes |
| Extraordinary principal, joint_pool | Yes | No | No | Yes | No | No | No |
| Legal share recorded later | No | No | No | No | No | Yes | Only if Q-04 later ties equalization to ownership |

---

## 5. Display and reporting constraints

Every dashboard or report that shows money must label the layer:

- Bank balance
- Household expenses
- Mortgage interest
- Mortgage principal outstanding
- Recognized capital by owner
- Legal ownership (or “unspecified”)
- Internal equalization gap (approved starting difference vs posted recognized capital)

A single “who is ahead” number is forbidden unless it states which layer it measures.

The approved starting difference and posted recognized equalization must be labeled separately while remaining Q-02 posting is still pending. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. Approval of a later contribution does not by itself generate a recognition entry. Creation of a new capital concept does not generate a recognition entry. Mere passage of time does not generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Later contributions keep their own classification and are never recorded as initial capital.

---

## 6. Prohibited inferences

1. Joint account payment ⇒ 50/50 capital.
2. 50/50 expense rule ⇒ 50/50 capital or 50/50 legal ownership.
3. Approved initial eligible capital ⇒ legal ownership or property equity.
4. Mortgage principal paid ⇒ both owners contributed capital, or that the joint account identified the funder.
5. Capital totals ⇒ legal ownership percentages.
6. Valuation minus mortgage ⇒ approved equity, until Q-16.
7. Transfer into the joint account ⇒ capital, unless classified and recognized as such.
8. Policy suggestion ⇒ posted cash or capital.

See [unresolved-decisions.md](unresolved-decisions.md) for decisions that still require approval.
