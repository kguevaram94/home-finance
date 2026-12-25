# ADR-0002: Decimal money arithmetic

- Status: **proposed architecture; Q-11.P3 Decimal calculations and whole-cent official accounting approved by owners on 2026-12-21; Q-11.P4 period traceability approved; Q-11.P5 last-cent inversion rule approved; Q-11.P6 alternating residual-cent assignment approved; Q-11.P7 equally close cent-pair tie resolution approved; Q-11.P8 treatment of pending 0.01 EUR differentials approved; Q-11.P9 residuals in 50/50 splits approved; Q-11.P10 HALF-UP as the general rounding mode approved** (constitution already forbids floating-point money; Q-11 is resolved and closed documentarily)
- Date: 2026-12-21
- Related questions: Q-11 (resolved and closed documentarily), Q-20
- Related domain: [specs/01-domain/money-precision.md](../../../specs/01-domain/money-precision.md)

## Context

Mortgage amortization, expense allocation, and equalization are sensitive to rounding. IEEE-754 floating point is unsafe for currency.

Under the unconfirmed candidate convention, exact Decimal arithmetic gives `252000.00 × 0.0205 / 12 = 430.50`. If the monthly rate is pre-rounded, the interest cent can change (for example 6 decimal places yields 430.42). Working precision and rounding mode are now explicit: exact Decimal intermediate calculations (Q-11.P3 and Q-11.P10) and HALF-UP conversion to cents (Q-11.P10). Rate convention remains Q-09. A generated schedule must not be treated as authoritative until Q-09 is approved.

The monthly installment amount itself remains unknown (Q-09) and must not be invented.

## Decision

1. Represent all monetary amounts with Decimal types end-to-end (domain, persistence, APIs). Approved Q-11.P3: internal monetary calculations use exact Decimal arithmetic, avoiding errors from binary floating-point precision.
2. Official accounting records exclusively whole-cent amounts (approved Q-11.P3). Fractional-cent postings are not allowed. Persist money with fixed scale **2 decimal places** for EUR as the proposed storage of that approved whole-cent scale, unless a later ADR revises the storage type.
3. Choose one Decimal library/strategy before coding (candidate: Prisma `Decimal` + a domain wrapper). Record the library choice in a follow-up ADR or an amendment here before implementation.
4. Use the approved rounding mode HALF-UP (Q-11.P10) when converting Decimal monetary results into two-decimal accountable amounts. Exact ties round away from zero. Q-11.P3 does not itself choose the mode; Q-11.P10 does. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals.
5. Use a higher working precision (proposed: at least 16 decimal places) for intermediate mortgage math, then record official accounting amounts as whole cents. Intermediate calculations keep exact Decimal arithmetic, with no premature rounding (approved Q-11.P10). The conversion mode is approved Q-11.P10 HALF-UP.
6. Store bank transactions as `amount ≥ 0` + `direction` enum.
7. Persist applied allocation cents on `AllocationApplication`. Approved Q-11.P9 chooses the 50/50 residual policy. This revision does not authorize Prisma models or migrations.

Q-11.P3 does not choose 0.01 EUR pending-differential cases or 50/50 residuals. Approved Q-11.P4 requires each equalization period to retain `P`, `D_calculated`, `D_posted`, the final attributions, residual recipient when a residual cent exists, rounding adjustment, and rounding-policy version. Q-11.P4 does not itself choose the residual assignee or the rounding mode. Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Q-11.P5 does not choose the rounding mode or close Q-11. Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. `residual_recipient` records who received the residual in each period. Q-11.P6 does not choose the rounding mode, close 0.01 EUR pending-differential cases as a class, decide 50/50 residuals, or close Q-11. Approved Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual-cent assignment belong to the same accounting event. One residual consumes a single alternation turn. Periods without a residual do not consume or modify the turn. Q-11.P7 does not choose the rounding mode, close 0.01 EUR pending-differential cases as a class, decide 50/50 residuals, or close Q-11. Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P8 does not choose the rounding mode, decide 50/50 residuals, or close Q-11. Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. The first residual of a 50/50 capital split goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. The first residual of a 50/50 expense split goes to Kevin, then Beatriz, then Kevin, and so on, with an independent counter. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P9 does not itself choose the rounding mode or modify EQ-8 or the 200.00 EUR monthly target. Approved Q-11.P10: HALF-UP is the general monetary rounding mode. Exact ties round away from zero. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Intermediate calculations keep exact Decimal arithmetic. Historical records are not recalculated automatically. Fractional-cent postings are not allowed. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11. EQ-8 and the 200.00 EUR monthly target stay unchanged. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not close Q-02. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.

### Rounding mode (approved Q-11.P10)

| Option | Mode | Status |
|--------|------|--------|
| R-HALF-UP | Half away from zero | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P10 |
| R-HALF-EVEN | Banker's rounding | Not selected |
| R-HALF-DOWN | Half toward zero | Not selected |

### Allocation residual policy (approved Q-11.P9)

Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences. For 50/50 capital splits, the first residual goes to Kevin, the second to Beatriz, the third to Kevin, and so on, with an independent counter. For 50/50 expense splits, the first residual goes to Kevin, the second to Beatriz, the third to Kevin, and so on, with an independent counter. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. Both sequences are independent of the equalization alternation in Q-11.P6 and Q-11.P7. These rules are not used to modify EQ-8 or the 200.00 EUR monthly target.

The earlier workshop options remain analysis only and are not selected:

| Option | Residual cent |
|--------|---------------|
| A-OWNER-A | Always Kevin |
| A-OWNER-B | Always Beatriz |
| A-FIRST-NAMED | Stable sort by owner id |
| A-LARGEST-SHARE | Larger unrounded share; stable owner-id tie-break |
| A-EXPENSE-BEARER | Funding owner when known; else A-FIRST-NAMED |

**Approved Q-11.P10 selects R-HALF-UP as the general rounding mode.** Approved Q-11.P3 requires Decimal internal calculations and whole-cent official accounting. Approved Q-11.P6 selects alternating residual-cent assignment for the equalization residual cent. Approved Q-11.P7 resolves equally close equalization cent-pair ties with that same sequence. Approved Q-11.P8 treats pending 0.01 EUR equalization differentials. Approved Q-11.P9 selects the 50/50 residual sequences. Those residual rules prevail over independent HALF-UP rounding where they apply.

## Consequences

- Deterministic, independently testable calculations
- Slightly more verbose arithmetic than native numbers
- UI must format Decimals; never silently coerce to `number` for math
- Official accounting cannot post fractional cents
- Mortgage features remain blocked on Q-09 and the other mortgage blockers. Closing Q-11 does not by itself authorize amortization or allocation implementation while other blockers remain
- Bank cents are never overwritten to force agreement with a projection (Q-28)

## Alternatives considered

- Integer cents only: viable; still requires Decimal or bigint discipline for rates
- Floating point with epsilon: rejected by constitution
