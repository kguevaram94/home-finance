# ADR-0007: Equalization policy — approved monthly net difference, catalog retained

- Status: **proposed architecture; MVP mechanism, EQ-8, Q-11.P1 through Q-11.P10 approved by owners on 2026-12-21. Q-11 is resolved and closed documentarily.**
- Date: 2026-12-21
- Related open questions: Q-02, Q-04, EQ-3, EQ-5..EQ-7. Q-11 is resolved and closed documentarily.
- Related domain: [specs/01-domain/equalization.md](../../../specs/01-domain/equalization.md)

## Context

Business objective: equalize accumulated recognized capital of both owners. Approved starting difference is 8293.00 EUR in favor of Beatriz (`34700.00 − 26407.00`). Every listed initial concept is eligible initial capital.

The household approved a specific MVP mechanism. Unapproved 100% or 50/50 formulas remain forbidden.

Equalization is distinct from bank balance, expense sharing, mortgage outstanding principal, interest, and legal ownership.

## Decision

1. MVP mechanism (approved): monthly net capital-contribution difference of **200.00 EUR in favor of Kevin**.
   - The ordinary pending target is that Kevin’s capital attribution exceeds Beatriz’s by a net 200.00 EUR.
   - This is not Kevin +200.00 and Beatriz −200.00.
   - Interest is excluded.
   - The total installment is unchanged.
2. EQ-8 (approved): `D_target` starts at 200.00 EUR. `D_applied = min(D_target, P)`, and `D_applied` also never exceeds the pending equalization balance `G`. Kevin `(P + D_applied) / 2`, Beatriz `(P − D_applied) / 2`. The previous requirement that `P ≥ 200.00` is withdrawn.
3. Last period uses the actual remaining equalization balance, not a forced 200.00 EUR. Baseline estimate: 41 months at 200.00, then 93.00. Recalculate the remaining balance each period. Do not store 42 months as a duration.
4. Persist policies as versioned `equalization_policy` rows. Catalog types P1–P4 remain available for a later approved policy change. Future policy changes are not approved by this revision.
5. Track approved starting difference and posted recognized capital separately while remaining Q-02 posting is pending. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.
6. Equalization never infers capital funding from joint-account payments (ADR-0006).
7. Policy suggestions do not post cash or capital automatically unless EQ-7 later allows it. Proposed default: manual confirmation.
8. Do not execute the formula in application code until remaining blockers are answered, especially remaining Q-02 posting and funding/recognition timing. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not lift that block. EQ-8 and Q-11.P1 through Q-11.P10 are approved. Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz, with Kevin as the first recipient; `residual_recipient` records who received the residual in each period. Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6; one residual consumes a single alternation turn. Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules; if assigning the last cent would invert equalization, the close is not forced and the cent remains pending; if no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P9: residuals of 50/50 capital and expense splits use independent alternating sequences, each starting with Kevin, each advancing only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P9 is not used to modify EQ-8 or the 200.00 EUR monthly target. Q-11.P10: HALF-UP is the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions; Kevin’s and Beatriz’s capital attributions are not independently rounded. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, or capital recognition timing.
9. Official gap uses recognized eligible capital only. After remaining Q-02 posting of the approved initials, the official starting gap is 8293.00.
10. Negative capital attribution is forbidden. Overcompensation that inverts the gap is forbidden. An unapplied remainder stays pending for later periods.
11. Extraordinary repayments follow existing funding and attribution rules. They are not automatically part of the monthly applied differential.

## Consequences

- Domain documents can specify the approved formula and worked examples
- Equalization **execution** remains blocked on remaining Q-02 posting and funding. Q-11 is closed documentarily and is no longer an open rounding blocker. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.
- Avoids locking the household into a wrong catch-up formula for unresolved operational questions
- Prevents mixing expense settlement (Q-21) with capital equalization

## Alternatives considered

- P1 fixed extra Kevin contribution independent of `P`: not the approved MVP mechanism
- Silent 50/50 principal attribution: rejected; would ignore the approved 200.00 EUR difference
- Kevin +200 and Beatriz −200: rejected; that would be a 400.00 difference
- Store 42 months as a fixed term: rejected; remaining balance must be recomputed
- Require `P ≥ 200.00` before applying the 200.00 EUR split: withdrawn by approved EQ-8
- Skip the month, write off the unapplied differential, or assign negative capital: rejected
- Applied differential limited by `P` and by the pending equalization balance, with unapplied remainder carried forward: approved as EQ-8
