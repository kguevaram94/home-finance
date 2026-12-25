# Mortgage Calculations

Status: **approved method** for Q-09, Q-28, and EQ-M1 (2026-12-25 delegation). Payment day, first installment, actual monthly installment, and fees remain **runtime configuration** — do not invent. Q-11.P9/P10 approved; Q-11 closed documentarily.

---

## 1. Approved contractual inputs

| Field | Value |
|-------|-------|
| Initial principal | 252000.00 EUR |
| Annual interest rate | 2.05% fixed |
| Term | 360 months |
| Start date | 2026-10-16 |
| Property purchase price | 280000.00 EUR (context) |
| Valuation | 315000.00 EUR (context; equity formula TBD) |

Unknown and therefore not seeded:

- Monthly payment amount
- Payment day
- First installment date
- Confirmed amortization method
- Day-count / monthly rate convention
- Fees or insurance inside the installment
- Prepayment fee rules

---

## 2. Schedule parameters (Q-09)

| Parameter | Status |
|-----------|--------|
| Amortization method | **Approved:** French annuity (constant installment) |
| Interest convention | **Approved:** monthly rate = `annualRate / 12`; interest to cents with Q-11.P10 HALF-UP |
| Payment day of month | **Runtime config** (unknown until bank contract) |
| First installment date | **Runtime config** |
| Monthly installment amount | **Runtime config** (never hardcode) |
| Fees / insurance in installment | **Runtime config** |
| Prepayment fee rules | Out of MVP unless bank data supplied |

Implement projection engine with approved math; treat bank-posted splits as authoritative when they differ (**Q-28**: bank actuals win).

---

## 3. French amortization (approved projection formula)

This section is the **projection** formula. Bank advice may differ; posted amounts follow bank actuals (Q-28).

Monthly rate, if annual/12 is confirmed:

```text
r = 0.0205 / 12
```

Annuity payment, before the approved rounding policy:

```text
PMT = P0 × (r × (1+r)^N) / ((1+r)^N − 1)
```

where `P0 = 252000.00`, `N = 360`.

For period `k` with opening principal `P_{k-1}`:

```text
interest_k   = round(P_{k-1} × r)     # approved Q-11.P10 HALF-UP
principal_k  = PMT_rounded − interest_k
closing_k    = P_{k-1} − principal_k
```

The final period must bring outstanding principal to exactly 0.00.

### Illustrative first-period interest only

Exact Decimal arithmetic, if interest is `principal × annualRate / 12` with no pre-rounded monthly rate:

```text
252000.00 × 0.0205 / 12 = 430.50 exactly
```

If the monthly rate is rounded before multiplication, the interest cent can differ (see [money-precision.md](money-precision.md)). Example: a monthly rate pre-rounded to 6 decimal places yields `430.42` after cent rounding.

None of these figures is a confirmed bank interest amount or a monthly installment. The payment and principal portions remain unknown until Q-09 is answered and, preferably, until the lender schedule or first bank advice is available.

Persisted `MortgageAmortization` rows, once generated, are projections until settled. They are regenerable for **future** periods when extraordinary repayments occur. Prior posted periods stay as posted.

---

## 4. Entities in calculation flow

```text
Mortgage (terms)
   └── MortgageAmortization (schedule lines: interest, principal, balances)
   └── MortgageInstallment (due occurrence; links schedule + bank Transaction)
```

When payment is observed on the bank account:

1. Match Transaction to MortgageInstallment when possible.
2. Split Transaction into `mortgage_interest` + `mortgage_principal` (+ fees if any), using bank evidence.
3. Post journal (interest expense + liability reduction + bank).
4. Apply funding attribution on the principal split.
5. Recognize capital only through the approved capital path.

Bank actuals are cash facts. Schedule lines are expected loan math. If they differ, Q-28 decides the posting rule. Until then, record the bank split and leave the variance visible.

---

## 5. Interest vs principal vs capital vs expenses

| Component | Accounting | Expense allocation | Eligible capital | Equalization |
|-----------|------------|--------------------|------------------|--------------|
| Interest | Expense | Default 50/50 | Never | Unchanged |
| Principal | Liability reduction | Not an expense | Amortized capital `P` may be attributed under the approved equalization formula after explicit funding and recognition | Changes only if recognized capital changes. Approved attribution: `D_applied = min(D_target, P, G)`, Kevin `(P + D_applied) / 2`, Beatriz `(P − D_applied) / 2`. Interest is never part of `P` |
| Fees (if any) | Per classification | Per category rule | Usually no; confirm in Q-10 | Unchanged unless later approved as capital |

---

## 6. Extraordinary repayments

Definition: unscheduled principal payment reducing outstanding mortgage principal.

Domain effects:

1. Reduce `LIAB.MORTGAGE` by the repayment amount.
2. Recalculate **future** amortization from the new outstanding principal. Term vs payment follows EQ-M1.
3. If funding is owner and recognition is allowed, recognize eligible CapitalContribution for that owner. An extraordinary repayment is not automatically part of the monthly 200.00 EUR equalization difference.
4. Link Document if provided.
5. Do not rewrite past posted installments.

**EQ-M1:** after extraordinary repayment, keep the same end date (lower payment) or keep payment and shorten term? This is contract-dependent and must be confirmed.

---

## 7. Funding attribution for installments (Q-07)

Paying from the joint account does not attribute principal capital.

| Scenario | Principal capital effect |
|----------|--------------------------|
| Joint pay, `joint_pool` | Liability decreases only |
| Joint pay, Kevin owner funding, recognized | Kevin eligible capital increases |
| Joint pay, split funding Kevin/Beatriz, recognized | Each increases by funded principal |
| `unattributed` | Liability decreases; capital pending attribution |

Interest remains an expense in every row of this table.

---

## 8. Edge cases

| Case | Handling |
|------|----------|
| Partial installment payment | Installment `partially_paid`; post only the paid interest/principal from explicit splits; do not invent full schedule fulfillment |
| Overpayment | Separate extraordinary principal or other explicit classification |
| Payment before first due date | Classify explicitly; may be fees or deposit, not automatically schedule line 1 |
| Rate shown vs bank actual interest | Prefer bank advice / statement split when reconciling; keep the projection as baseline; Q-28 |
| Rounding drift vs bank | Record bank actuals; do not overwrite bank cents with projection cents |
| Start date 2026-10-16 with later first installment | Do not assume the first payment date equals the start date |

---

## 9. Acceptance fixtures (to be filled after Q-09)

Before coding, add tables from an approved source (lender schedule or confirmed formula + first bank advice):

1. First 3 months: due date, payment, interest, principal, closing balance.
2. Month with extraordinary repayment mid-schedule.
3. Final month zeroing principal.
4. Allocation of interest 50/50 with odd-cent residual. Approved Q-11.P9 assigns that residual with the independent 50/50 expense sequence, starting with Kevin. An exact split does not consume or modify that turn.

Until those fixtures exist, the mortgage feature remains blocked. Synthetic examples in [examples-and-edge-cases.md](examples-and-edge-cases.md) use labeled placeholder amounts and are not a substitute for lender figures.
