# Monetary Precision and Rounding

Status: **approved for Q-11** (Q-11.P1 through Q-11.P10 **APROBADA POR AMBOS PROPIETARIOS**; Q-11 **RESUELTA / CERRADA DOCUMENTALMENTE**. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not close Q-02. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.)

Related ADR: [ADR-0002](../../docs/architecture/decisions/ADR-0002-decimal-money.md)

---

## 1. Approved constraints

1. Never use JavaScript floating-point (`number`) for monetary calculation.
2. Use Decimal arithmetic end-to-end (domain, persistence, APIs). Approved Q-11.P3: internal monetary calculations use exact Decimal arithmetic, avoiding errors from binary floating-point precision.
3. All calculations must be deterministic and independently testable.
4. Client-submitted totals are never trusted; server recomputes.
5. Every persisted monetary amount and every journal line uses currency scale. Approved Q-11.P3: official accounting records exclusively whole-cent amounts. Fractional-cent postings are not allowed.

Q-11.P3 does not itself choose the general rounding mode, 0.01 EUR closings, or 50/50 capital or expense residuals. Those items are approved separately: 0.01 EUR closings as Q-11.P8, 50/50 capital or expense residuals as Q-11.P9, equally close ties as Q-11.P7, and HALF-UP as the general rounding mode as Q-11.P10.

Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Q-11.P4 does not itself choose who receives the residual cent, decide fixed versus alternating assignment, resolve ties or 0.01 EUR pending-differential cases, or choose the general rounding mode. Equally close ties are approved separately as Q-11.P7. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. HALF-UP is approved separately as Q-11.P10. Historical period figures stay attached to the stored rounding-policy version.

Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Q-11.P5 does not itself choose 0.01 EUR pending-differential cases as a class, 50/50 residuals, or the general rounding mode. A conserved pending cent is not an assigned residual. Equally close ties are approved separately as Q-11.P7. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. HALF-UP is approved separately as Q-11.P10.

Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. Periods without a residual cent do not alter the sequence. `residual_recipient` records who received the residual in each period. Historical traceability is maintained. Q-11.P6 does not itself resolve equally close ties, 0.01 EUR pending-differential cases as a class, 50/50 capital or expense residuals, or the general rounding mode. Equally close ties are approved separately as Q-11.P7. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. HALF-UP is approved separately as Q-11.P10. The Q-11.P9 sequences are independent of this equalization alternation.

Approved Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual-cent assignment belong to the same accounting event. One residual consumes a single alternation turn. The sequence does not advance twice because the tie was resolved and the residual assigned. Periods without a residual do not consume or modify the turn. Q-11.P7 does not itself close 0.01 EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. Pending 0.01 EUR differentials are approved separately as Q-11.P8. Residuals in 50/50 splits are approved separately as Q-11.P9. HALF-UP is approved separately as Q-11.P10. The Q-11.P9 sequences are independent of this equalization alternation.

Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P8 does not itself decide 50/50 capital or expense residuals, or choose the general rounding mode. Q-11.P1 through Q-11.P7 stay approved and unmodified. Residuals in 50/50 splits are approved separately as Q-11.P9. HALF-UP is approved separately as Q-11.P10.

Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. For 50/50 capital splits, the first residual goes to Kevin, the second to Beatriz, the third to Kevin, and so on, with an independent counter for this category. For 50/50 expense splits, the first residual goes to Kevin, the second to Beatriz, the third to Kevin, and so on, with an independent counter for this category. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other. Both sequences are independent of the equalization alternation defined in Q-11.P6 and Q-11.P7. These rules are not used to modify EQ-8 or the 200.00 EUR monthly target. Q-11.P9 does not itself choose the general rounding mode. Q-11.P1 through Q-11.P8 stay approved and unmodified. HALF-UP is approved separately as Q-11.P10.

Approved Q-11.P10: HALF-UP is the general monetary rounding mode. It converts Decimal monetary results into two-decimal accountable amounts. Exact ties round away from zero. Fractional-cent postings are not allowed. Q-11.P1–P8 prevail over HALF-UP for equalization attributions; Kevin’s and Beatriz’s capital attributions are not independently rounded. Q-11.P9 prevails over HALF-UP for 50/50 residuals; the independent capital and expense sequences stay in force. Intermediate calculations keep exact Decimal arithmetic, with no premature rounding. Historical records are not recalculated automatically; their amounts and the rounding policy with which they were generated stay in force. After P10, Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11.

---

## 2. Currency and scale

| Rule | Proposed value | Status |
|------|----------------|--------|
| Currency | EUR only for MVP | Proposed (Q-20: EUR-only permanently?) |
| Scale | 2 decimal places (cents) | Official accounting amounts must be whole cents (approved Q-11.P3). Display and storage details remain proposed |
| Storage | Fixed-scale Decimal / NUMERIC(18,2) for money | Proposed implementation of the approved whole-cent official scale |
| Rates | Decimal with scale sufficient for 0.0205 and monthly division | Proposed |
| Percentages | Decimal; 50.00 means 50% | Proposed |
| Display | Always show 2 decimals for money | Proposed |

Intermediate mortgage interest calculations use a higher working precision **before** rounding to cent scale.

**Working precision:** internal calculations use Decimal arithmetic (approved Q-11.P3). Intermediate calculations keep exact Decimal arithmetic, with no premature rounding (approved Q-11.P10). At least 16 decimal places internally remains a proposed implementation of that Decimal working precision. Official accounting records whole cents only (approved Q-11.P3). Approved Q-11.P10 chooses HALF-UP to convert a working amount to whole cents.

---

## 3. Rounding mode (approved Q-11.P10)

Approved Q-11.P10: HALF-UP is the general monetary rounding mode. Exact ties round away from zero.

| Option ID | Mode | Behavior on an exact 0.005 EUR residual | Status |
|-----------|------|-----------------------------------------|--------|
| R-HALF-UP | Half away from zero / commercial | 1.005 → 1.01 | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P10 |
| R-HALF-EVEN | Banker's rounding | Tie goes to even preceding digit; exact Decimal-library tie rule must be specified | Not selected |
| R-HALF-DOWN | Half toward zero | 1.005 → 1.00 | Not selected |

Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Historical records keep the amounts and the rounding policy with which they were generated. Fractional-cent postings are not allowed.

### Why rate convention and operation order matter

These figures are **illustrations under unconfirmed assumptions**. They are not bank amounts.

Exact Decimal arithmetic, if the approved convention is “annual interest divided by 12, without pre-rounding the monthly rate”:

```text
252000.00 × 0.0205 / 12 = 430.50 exactly
```

If the monthly rate `0.0205 / 12` is rounded **before** multiplying by principal, the interest cent can change:

| Pre-rounded monthly rate | Raw interest | Rounded to cents (approved Q-11.P10 HALF-UP) |
|--------------------------|--------------|------------------------------|
| 6 decimal places (`0.001708`) | 430.416 | 430.42 |
| 8 decimal places (`0.00170833`) | 430.49916 | 430.50 |
| unrounded `0.0205 / 12` | 430.50 | 430.50 |

`0.0205 / 12` is a repeating decimal. Proposed calculation order, pending Q-09: compute interest as `principal × annualRate / 12` at high working precision, then convert to cents with approved Q-11.P10 HALF-UP. Do not pre-round the monthly rate unless the approved contract convention requires it. Intermediate calculations keep exact Decimal arithmetic, with no premature rounding.

Q-09 (day-count / rate convention) remains pending and must be approved before a generated mortgage schedule is treated as authoritative. Q-11 is resolved documentarily: working precision is exact Decimal, and the conversion mode is HALF-UP. The system must not treat `430.50` as a confirmed first-period bank interest amount.

The monthly payment amount remains unknown (Q-09).

### Allocation residual policy (approved Q-11.P9)

When splitting an amount 50/50, a 0.01 EUR residual can remain.

Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. The first residual of a 50/50 capital split goes to Kevin, then Beatriz, then Kevin, and so on. The first residual of a 50/50 expense split goes to Kevin, then Beatriz, then Kevin, and so on. Each category keeps an independent counter. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. These rules are not used to modify EQ-8 or the 200.00 EUR monthly target.

The earlier workshop options below remain analysis only. They are not selected.

| Option ID | Residual assignment |
|-----------|---------------------|
| A-OWNER-A | Always assign leftover cent to Kevin |
| A-OWNER-B | Always assign leftover cent to Beatriz |
| A-FIRST-NAMED | Assign to first owner in stable sort by owner id |
| A-LARGEST-SHARE | Assign to the owner with the larger unrounded share; tie-break by stable owner id |
| A-EXPENSE-BEARER | Assign residual to the funding owner when funding is known; else A-FIRST-NAMED |

Approved Q-11.P6 records alternating residual-cent assignment for the equalization residual cent. Approved Q-11.P7 resolves equally close equalization cent-pair ties with that same sequence. Approved Q-11.P8 treats pending 0.01 EUR equalization differentials. Approved Q-11.P9 chooses the 50/50 residual policy. Approved Q-11.P10 chooses HALF-UP as the general rounding mode. Q-11.P9 prevails over HALF-UP for assigning 50/50 residuals. Mortgage implementation still depends on Q-09 and the other mortgage blockers. Closing Q-11 does not by itself authorize implementation.

AllocationApplication stores the resulting cents so history does not depend on recomputation. Approved Q-11.P9 does not authorize Prisma models or migrations.

---

## 4. Where rounding applies

| Calculation | Round when |
|-------------|------------|
| Bank Transaction amount | On import/entry (bank already provides cents) |
| TransactionSplit amounts | On classification; must sum exactly to parent |
| Allocation shares | After applying percentages; apply the approved Q-11.P9 residual sequence of that 50/50 category |
| Mortgage interest for period | Per chosen amortization formula; then convert to cents with approved Q-11.P10 HALF-UP |
| Mortgage principal for period | Payment − interest, or approved formula; opening − principal = closing exactly |
| Extraordinary repayment | As entered (cents); reduce outstanding principal by exact cents |
| Equalization gap | From recognized eligible capital totals (already cents) |
| Suggested policy contribution | Convert suggestion to cents with approved Q-11.P10 HALF-UP; never post a suggestion without confirmation unless a future approved policy says otherwise |
| Monthly capital attribution `(P + D_applied) / 2` | Q-11.P1 priorities approved: conserve `P`, no negative attribution, posted differential must not invert or exceed `G`, approach the target differential and accept 0.01 EUR only when inevitable. Q-11.P2 approved: independent rounding discarded; attributions determined jointly in whole cents that sum to `P`, with any residual cent resolved by an explicit allocation rule. Q-11.P3 approved: Decimal internal calculations; official accounting records exclusively whole cents. Q-11.P4 approved: each equalization period retains `P`, `D_calculated`, `D_posted`, final attributions, residual recipient when a residual cent exists, rounding adjustment, and rounding-policy version. Q-11.P5 approved: if posting the last cent would invert equalization, the close is not forced, the cent stays pending, negative attributions are forbidden, the pending differential is not exceeded, and the balance stays open until it can be resolved under the approved priorities. Q-11.P6 approved: residual-cent assignment alternates between Kevin and Beatriz; Kevin is the first recipient; `residual_recipient` records who received the residual. Q-11.P7 approved: equally close whole-cent attribution-pair ties are resolved with that same sequence; one residual consumes one turn. Q-11.P8 approved: if the pending cent can be assigned without inverting equalization, it is assigned under Q-11.P1 and Q-11.P2–P7; if assigning the last cent would invert equalization, the close is not forced and the cent remains pending; if no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P9 approved: residuals of 50/50 capital and expense splits use independent alternating sequences, each starting with Kevin, each advancing only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P10 approved: HALF-UP is the general rounding mode; Q-11.P1–P8 prevail over HALF-UP for these equalization attributions. Q-11 is resolved and closed documentarily. Closing Q-11 does not authorize execution while Q-02, funding, and recognition timing remain open |

Bank amounts are already in cents. The system must not “correct” a bank amount to match a projection. Variances follow Q-28.

---

## 5. Sign conventions (proposed)

| Context | Convention |
|---------|------------|
| Bank Transaction | `amount` Decimal always ≥ 0 + `direction: debit\|credit` |
| Journal lines | Debit and credit columns, both ≥ 0; each line has exactly one side > 0; Σ debit = Σ credit |
| Capital totals | Non-negative recognized contributions |
| Equalization gap | `BeatrizRecognizedEligible − KevinRecognizedEligible` |

---

## 6. Testing requirements

Minimum tests before any money feature is complete:

- Decimal precision preserved across persistence round-trip
- Approved Q-11.P10 HALF-UP rounding applied consistently, with Q-11.P1–P8 prevailing for equalization attributions and Q-11.P9 prevailing for 50/50 residuals
- Historical records keep their original amounts and rounding-policy version after HALF-UP is adopted
- Exact HALF-UP ties round away from zero (`1.005` → `1.01`)
- Mortgage interest reproducibility under the approved rate convention, including the pre-rounded monthly-rate case
- 50/50 allocation residual cases (odd cent)
- Mortgage interest/principal split reproduces approved schedule fixtures
- Sum of splits equals parent for edge amounts (`0.01`, `9999999.99`)
- No code path coerces money to IEEE-754 `number` for arithmetic
- Report totals recomputed from journal lines equal stored projections
- Equalization period assessments retain the approved Q-11.P4 fields and remain reproducible from those stored figures
- When posting the last cent would invert equalization, the approved Q-11.P5 rule is applied: the close is not forced, the cent stays pending, and the remaining equalization balance stays open until it can be resolved under the approved priorities
- Assigned residual cents follow the approved Q-11.P6 alternating sequence, starting with Kevin, and each assigned residual is recorded in `residual_recipient`
- Equally close whole-cent attribution-pair ties follow the approved Q-11.P7 rule, using the Q-11.P6 sequence, with one residual consuming one alternation turn
- Pending 0.01 EUR differentials follow the approved Q-11.P8 rule: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending; a 0.01 EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures
- Residuals of 50/50 capital splits follow the approved Q-11.P9 capital sequence, starting with Kevin, advancing only when a real residual exists, independently of the expense sequence and of the Q-11.P6 / Q-11.P7 equalization sequence
- Residuals of 50/50 expense splits follow the approved Q-11.P9 expense sequence, starting with Kevin, advancing only when a real residual exists, independently of the capital sequence and of the Q-11.P6 / Q-11.P7 equalization sequence
- Exact 50/50 splits without a residual do not consume or modify either Q-11.P9 turn
- Intermediate Decimal calculations keep exact precision and are not rounded before the accountable-cent boundary
- No posting records a fractional cent
