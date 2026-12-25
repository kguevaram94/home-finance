# Rounding Policy Workshop — Q-11

Status: **RESUELTA / CERRADA DOCUMENTALMENTE** — Q-11.P1 through Q-11.P10 are **APROBADA POR AMBOS PROPIETARIOS**  
Date: 2026-12-21  
Revision: 2026-12-21 — Q-11.P1 accounting priorities, Q-11.P2 joint determination of capital attributions, Q-11.P3 Decimal calculations with whole-cent official accounting, Q-11.P4 period traceability, Q-11.P5 conservation of a last cent that would invert equalization, Q-11.P6 alternating residual-cent assignment, Q-11.P7 resolution of equally close cent-pair ties, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, and Q-11.P10 HALF-UP as the general monetary rounding mode approved by both owners. No internal Q-11 decision remains pending. Q-11 is resolved and closed documentarily.  
Scope: equalization cent handling when `(P + D_applied) / 2` is not an exact cent, plus the general conversion of Decimal monetary results into two-decimal accountable amounts. Approved Q-11.P9 residuals in 50/50 splits are recorded here because they share the same residual-cent posting constraints and remain distinct from the equalization alternation. Approved Q-11.P10 records HALF-UP as the general rounding mode, with the approved exceptions and priorities below.

This document records Q-11.P1 through Q-11.P10 as approved by both owners. After P10, Q-11 is resolved and closed documentarily. Closing Q-11 does **not** approve Q-02 posting, funding, capital recognition timing, Q-09 schedule inputs, or other blockers external to Q-11, and it does **not** change the approved equalization policy. Approved Q-11.P6 records alternating residual-cent assignment between Kevin and Beatriz, with Kevin as the first recipient. Approved Q-11.P7 resolves equally close whole-cent attribution-pair ties with that same alternating sequence, and a single residual consumes a single alternation turn. Approved Q-11.P8 treats pending 0.01 EUR differentials: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending; a 0.01 EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures. Approved Q-11.P9 records independent alternating sequences for residuals of 50/50 capital splits and 50/50 expense splits, each starting with Kevin, each with an independent counter that advances only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Approved Q-11.P10 records HALF-UP as the general mode for converting Decimal monetary results into two-decimal accountable amounts. Exact ties round away from zero. Fractional-cent postings are not allowed. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. EQ-8 and the 200.00 EUR monthly difference stay as approved. No application code, Prisma model, migration, or interface is implied.

Related reading:

- [equalization.md](equalization.md)
- [money-precision.md](money-precision.md)
- [accounting-journal.md](accounting-journal.md)
- [unresolved-decisions.md](unresolved-decisions.md)
- [decision-workshop.md](decision-workshop.md)
- [docs/open-questions.md](../../docs/open-questions.md)

---

## 1. Problem

### 1.1 Approved formulas that this workshop does not change

Approved EQ-8 attribution, with interest excluded:

```text
D_applied = min(D_target, P, G)
Kevin     = (P + D_applied) / 2
Beatriz   = (P − D_applied) / 2
```

Where:

- `P` = principal amortized in the period
- `G` = pending equalization balance
- `D_target` starts at `200.00` EUR; an unapplied remainder stays pending

Approved invariants that any cent rule must respect:

1. The sum of attributed capital equals `P` exactly.
2. Neither attribution is negative.
3. Kevin’s attribution is equal to or greater than Beatriz’s, except that a later owner decision could revisit a 0.01 residual.
4. `D_applied` never exceeds `G`. Overcompensation that inverts the gap is forbidden.
5. Every posted journal amount uses currency scale. Approved Q-11.P3 requires official accounting to record exclusively whole-cent amounts.
6. Every balance is reproducible from ledger entries and stored period figures. Approved Q-11.P4 names the equalization-period fields that must be retained for that reproducibility.

### 1.2 Where a fraction of a cent appears

`P`, `D_target`, and `G` are expected to be cent amounts. Division by 2 can still produce a half-cent.

Let `P` and `D_applied` be expressed in cents. Then:

- If `P` and `D_applied` have the **same** cent-parity (both even or both odd), both attributions are exact cents.
- If they have **opposite** cent-parity, both attributions end in `x.xx5` EUR.

Exact arithmetic still conserves principal:

```text
(P + D_applied) / 2 + (P − D_applied) / 2 = P
Kevin − Beatriz = D_applied
```

The journal cannot post `99.995` or `0.005`. Approved Q-11.P3 forbids official accounting of those fractional cents. Rounding therefore happens at the posting boundary. Q-11.P3 does not itself choose the rounding mode used at that boundary. Approved Q-11.P10 later chooses HALF-UP as that general mode.

When `D_applied = P`, the split is always `Kevin = P` and `Beatriz = 0.00`. Those EQ-8 limited months do not create a half-cent. Half-cents appear when both owners receive a positive unrounded share, or when equalization is complete and an odd-cent `P` is split 50/50 (`D_applied = 0.00`).

The real monthly `P` is unknown (Q-09). The examples below use **synthetic** `P` values. They are not bank amounts.

### 1.3 A parity constraint that no cent rule can avoid

After both attributions are posted as cents, the realized difference is:

```text
D_realized = Kevin_posted − Beatriz_posted
```

If the attributions are integer cents and sum to `P`, then `D_realized` has the **same cent-parity as `P`**.

If `D_applied` has the **opposite** parity to `P`, it is **impossible** to satisfy all three of the following at once:

1. Post only whole cents.
2. Conserve `P` exactly.
3. Realize `D_applied` exactly.

One of conservation or exact `D_applied` must move by `0.01`. The approved conservation invariant is the stronger of the two for the journal: amortized capital must be neither created nor destroyed. The 0.01 discrepancy then has to be absorbed in `D_realized` or remain in the pending gap. Approved Q-11.P8 does not allow an artificial adjustment or a tolerance close to absorb that remainder.

### 1.4 What Q-11 must decide for equalization

Q-11 covered rounding mode, residual assignment, working precision, and equalization cents. Those internal items are now decided by Q-11.P1 through Q-11.P10. For this workshop the equalization slice was:

- How to turn a half-cent attribution into posted cents.
- Who receives a residual cent, if anyone.
- Whether `D_realized` may differ from the formula `D_applied` by `0.01`.
- How the pending gap is recomputed after that posting.
- What happens when a remaining `G = 0.01` cannot be applied without violating parity or conservation.

Q-11.P1 is now approved and constrains that slice: posted attributions must conserve `P`, stay non-negative, keep the posted differential from inverting or exceeding `G`, and approach the target differential as closely as possible, accepting `0.01` only when mathematically inevitable.

Q-11.P2 is now approved and further constrains that slice: independent rounding of Kevin’s and Beatriz’s capital attributions is discarded. The two attributions must be determined jointly so that both are posted in whole cents, their sum equals amortized principal `P` exactly, and any residual cent is resolved by an explicit allocation rule. Q-11.P6 later supplies that explicit residual allocation rule for the equalization residual cent: alternating assignment between Kevin and Beatriz, starting with Kevin. Q-11.P7 later resolves equally close whole-cent attribution-pair ties with that same sequence. Q-11.P8 later treats pending 0.01 EUR differentials. Q-11.P9 later decides residuals of 50/50 capital splits and 50/50 expense splits with independent alternating sequences. Q-11.P10 later chooses HALF-UP as the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. The equalization slice is closed by those approved rules.

Q-11.P3 is now approved and constrains calculation and posting generally: internal monetary calculations use exact Decimal arithmetic, and official accounting records exclusively whole-cent amounts. Fractional-cent postings are not allowed. Q-11.P3 does not itself choose a rounding mode, equally close ties, 0.01 EUR closings, or 50/50 residuals. Q-11.P6 is approved separately as the alternating residual-cent assignment rule. Q-11.P7 is approved separately as the equally close cent-pair tie rule. Q-11.P8 is approved separately as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately as the residuals in 50/50 splits. Q-11.P10 is approved separately as HALF-UP, the general rounding mode. Approved Q-11.P10 also restates that intermediate calculations keep exact Decimal arithmetic and that premature rounding is not allowed.

Q-11.P4 is now approved and constrains period traceability: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Recording `residual_recipient` does not by itself choose who receives that cent. Q-11.P6 uses `residual_recipient` to record the alternating assignment. Q-11.P4 does not itself resolve ties or 0.01 EUR closings, or choose the general rounding mode. Q-11.P7 later resolves equally close ties. Q-11.P8 later treats pending 0.01 EUR differentials. Q-11.P9 later decides residuals of 50/50 splits with sequences independent of that equalization alternation. Q-11.P10 later chooses HALF-UP as the general rounding mode. Historical records keep the amounts and the rounding-policy version with which they were generated.

Q-11.P5 is now approved and constrains a last-cent close that would invert equalization: the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance stays open until it can be resolved respecting the approved accounting priorities. Q-11.P5 does not itself choose equally close ties, the complete 0.01 EUR pending-differential rule, 50/50 residuals, or the general rounding mode. Q-11.P6 is approved separately as the alternating residual-cent assignment rule. Q-11.P7 is approved separately as the equally close cent-pair tie rule. Q-11.P8 is approved separately as the treatment of pending 0.01 EUR differentials. Q-11.P9 is approved separately as the residuals in 50/50 splits. Q-11.P10 is approved separately as HALF-UP, the general rounding mode. A last cent conserved as pending under Q-11.P5 is not an assigned residual and does not advance the Q-11.P6 sequence.

Q-11.P6 is now approved and constrains residual-cent assignment: when a residual cent actually needs assignment, assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Periods without a residual cent do not alter the sequence. `residual_recipient` records who received the residual in each period. Q-11.P6 does not itself resolve equally close ties, the 0.01 EUR pending-differential cases as a class, 50/50 capital or expense residuals, or the general rounding mode. Q-11.P7 later resolves equally close ties with the same alternating sequence. Q-11.P8 later treats pending 0.01 EUR differentials. Q-11.P9 later decides 50/50 capital and expense residuals with sequences independent of this equalization alternation. Q-11.P10 later chooses HALF-UP as the general rounding mode.

Q-11.P7 is now approved and constrains equally close cent-pair ties: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual-cent assignment belong to the same accounting event. One residual consumes a single alternation turn. The sequence does not advance twice because the tie was resolved and the residual assigned. Periods without a residual do not consume or modify the turn. Q-11.P7 does not itself close the 0.01 EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. Approved Q-11.P1 priorities and Q-11.P5 last-cent inversion handling still apply. Q-11.P8 later treats pending 0.01 EUR differentials. Q-11.P9 later decides 50/50 capital and expense residuals with sequences independent of this equalization alternation. Q-11.P10 later chooses HALF-UP as the general rounding mode.

Q-11.P8 is now approved and constrains pending 0.01 EUR differentials: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Q-11.P8 does not itself decide 50/50 capital or expense residuals, or choose the general rounding mode. Q-11.P9 later decides 50/50 capital and expense residuals with sequences independent of the equalization alternation. Q-11.P10 later chooses HALF-UP as the general rounding mode.

Q-11.P9 is now approved and constrains residuals in 50/50 splits: two independent alternating sequences, one for 50/50 capital residuals and one for 50/50 expense residuals. Each sequence starts with Kevin, then Beatriz, then Kevin, and continues alternating. Each category keeps an independent counter. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other and of the equalization alternation in Q-11.P6 and Q-11.P7. Q-11.P9 does not modify EQ-8 or the 200.00 EUR monthly target, and it does not itself choose the general rounding mode.

Q-11.P10 is now approved and chooses HALF-UP as the general monetary rounding mode. HALF-UP converts Decimal monetary results into two-decimal accountable amounts. Exact ties round away from zero. Fractional-cent postings are not allowed. Q-11.P1–P8 prevail over HALF-UP for equalization attributions: Kevin’s and Beatriz’s capital attributions are not independently rounded. Q-11.P9 prevails over HALF-UP for assigning 50/50 residuals, and the independent capital and expense sequences stay in force. Intermediate calculations keep exact Decimal arithmetic, with no premature rounding. Historical records are not recalculated automatically when HALF-UP is adopted; their amounts and the rounding policy with which they were generated stay in force. Interest conversion to cents uses this general HALF-UP mode after exact Decimal calculation. Rate convention, day-count, and the real installment amount remain Q-09.

After Q-11.P10, no internal Q-11 decision remains pending. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11.

---

## 2. Alternatives and examples

Assumptions used in the tables unless a row says otherwise:

- `G` is large enough that it does not bind.
- `D` in the case title is the `D_applied` already limited by EQ-8.
- Posted amounts are EUR cents.
- Independent rounding is shown under R-HALF-UP, R-HALF-EVEN, and R-HALF-DOWN as evaluation of alternative A. Approved Q-11.P2 later discards A as a posting rule. Approved Q-11.P10 later chooses HALF-UP as the general rounding mode. That choice does not restore independent rounding of the two equalization attributions.

### 2.1 Mandatory named cases — exact formula results

| Case | P | D_applied | Exact Kevin | Exact Beatriz | Half-cent? |
|------|--:|----------:|------------:|--------------:|:----------:|
| Ordinary EQ-8 | 300.00 | 200.00 | 250.00 | 50.00 | No |
| Limited by P | 150.00 | 150.00 | 150.00 | 0.00 | No |
| Limited by odd-cent P | 100.01 | 100.01 | 100.01 | 0.00 | No |
| Opposite parity | 100.00 | 99.99 | 99.995 | 0.005 | **Yes** |
| Last-period baseline illustration | 800.00 | 93.00 | 446.50 | 353.50 | No |

The first three cases and the `800.00 / 93.00` case are already exact cents. Every alternative below posts the same figures. They remain mandatory because they prove that a cent rule must leave exact cases unchanged, must keep Beatriz at `0.00` when `D_applied = P`, and must never invent a negative attribution.

### 2.2 Alternative A — Independent rounding

Round Kevin and Beatriz separately to two decimals.

#### A.1 Named cases

| P | D | Mode | Posted Kevin | Posted Beatriz | Sum | Sum − P | D_realized |
|--:|--:|------|-------------:|---------------:|----:|--------:|-----------:|
| 300.00 | 200.00 | any | 250.00 | 50.00 | 300.00 | 0.00 | 200.00 |
| 150.00 | 150.00 | any | 150.00 | 0.00 | 150.00 | 0.00 | 150.00 |
| 100.01 | 100.01 | any | 100.01 | 0.00 | 100.01 | 0.00 | 100.01 |
| 100.00 | 99.99 | HALF-UP | 100.00 | 0.01 | **100.01** | **+0.01** | 99.99 |
| 100.00 | 99.99 | HALF-EVEN | 100.00 | 0.00 | 100.00 | 0.00 | **100.00** |
| 100.00 | 99.99 | HALF-DOWN | 99.99 | 0.00 | **99.99** | **−0.01** | 99.99 |
| 800.00 | 93.00 | any | 446.50 | 353.50 | 800.00 | 0.00 | 93.00 |

HALF-UP creates `0.01`. HALF-DOWN loses `0.01`. HALF-EVEN happens to conserve `P` in this one case, and then `D_realized` becomes `100.00` instead of `99.99`.

#### A.2 Odd-cent / half-cent cases

| P | D_applied | Exact Kevin / Beatriz | HALF-UP posted sum | HALF-EVEN posted sum | HALF-DOWN posted sum |
|--:|----------:|-----------------------|-------------------:|---------------------:|---------------------:|
| 100.01 | 0.00 | 50.005 / 50.005 | 100.02 (**+0.01**) | 100.00 (**−0.01**) | 100.00 (**−0.01**) |
| 300.01 | 200.00 | 250.005 / 50.005 | 300.02 (**+0.01**) | 300.00 (**−0.01**) | 300.00 (**−0.01**) |
| 0.01 | 0.00 | 0.005 / 0.005 | 0.02 (**+0.01**) | 0.00 (**−0.01**) | 0.00 (**−0.01**) |
| 800.00 | 0.01 | 400.005 / 399.995 | 800.01 (**+0.01**) | 800.00 | 799.99 (**−0.01**) |

HALF-EVEN is not a conservation rule. On `P = 100.01`, `D_applied = 0.00`, both `50.005` amounts have an even preceding digit, so both round to `50.00` and `0.01` disappears.

#### A.3 Conservation risk

Independent rounding can:

- create capital (`sum > P`);
- destroy capital (`sum < P`);
- conserve `P` only by changing `D_realized`;
- post a result that depends on the still-unapproved rounding mode.

That conflicts with the approved rule that attributed capital sums to `P`, and with the journal rule that a capital attribution of `P` cannot inflate or shrink `P`.

**A is incompatible with the approved conservation invariant whenever a half-cent appears and the chosen mode rounds both owners in the same direction.**

Approved Q-11.P2 discards independent rounding of the two attributions as a posting rule. The examples in this section remain the evaluation of A. They do not choose a residual assignee or an assignment rule.

### 2.3 Alternative B — Residual assigned to one owner

Compute one owner first, then assign the exact residual:

```text
Beatriz = P − Kevin
```

or the symmetric form with Kevin as residual. The user asked specifically about always assigning the residual cent to Beatriz.

Conservation of `P` then holds by construction, provided the first owner’s posted amount is itself a valid cent amount between `0.00` and `P`.

The remaining choice is how the first owner is rounded. That choice decides who receives the residual cent.

#### B.1 Residual to Beatriz, Kevin rounded HALF-UP

| P | D_applied | Exact Kevin | Posted Kevin | Residual Beatriz | Sum | D_realized |
|--:|----------:|------------:|-------------:|-----------------:|----:|-----------:|
| 300.00 | 200.00 | 250.00 | 250.00 | 50.00 | 300.00 | 200.00 |
| 150.00 | 150.00 | 150.00 | 150.00 | 0.00 | 150.00 | 150.00 |
| 100.01 | 100.01 | 100.01 | 100.01 | 0.00 | 100.01 | 100.01 |
| 100.00 | 99.99 | 99.995 | 100.00 | 0.00 | 100.00 | **100.00** |
| 800.00 | 93.00 | 446.50 | 446.50 | 353.50 | 800.00 | 93.00 |
| 300.01 | 200.00 | 250.005 | 250.01 | 50.00 | 300.01 | **200.01** |
| 100.01 | 0.00 | 50.005 | 50.01 | 50.00 | 100.01 | **0.01** |

Sum equals `P`. Beatriz is never negative in these rows. On every half-cent tie, HALF-UP gives Kevin the extra `0.005`, so Beatriz does **not** receive the residual cent. The residual-to-Beatriz label is therefore incomplete unless the rounding of Kevin is also specified. HALF-UP on Kevin systematically favors Kevin on `.xx5`.

#### B.2 Residual to Beatriz, Kevin truncated toward zero

| P | D_applied | Posted Kevin | Residual Beatriz | Sum | D_realized |
|--:|----------:|-------------:|-----------------:|----:|-----------:|
| 100.00 | 99.99 | 99.99 | 0.01 | 100.00 | **99.98** |
| 300.01 | 200.00 | 250.00 | 50.01 | 300.01 | **199.99** |
| 100.01 | 0.00 | 50.00 | 50.01 | 100.01 | **−0.01** |

Truncating Kevin always gives Beatriz the residual cent on a tie. After equalization is complete (`D_applied = 0.00`), that produces `Beatriz = Kevin + 0.01`, which violates the approved rule that Kevin’s attribution is equal to or greater than Beatriz’s.

#### B.3 Named cases that stay exact under B

`P = 300.00 / 200.00`, `150.00 / 150.00`, `100.01 / 100.01`, and `800.00 / 93.00` post identically under B, regardless of HALF-UP or truncation, because the exact split is already in cents.

#### B.4 Consequence of always assigning the residual cent to Beatriz

If the residual cent always goes to Beatriz:

- `P` is conserved.
- No cent is lost or duplicated.
- The rule is simple and needs no monthly toggle.
- Beatriz receives up to `0.01` more capital than the unrounded formula in every affected month.
- Over 12 synthetic months with `P = 800.01` and `D_applied = 200.00`, truncation of Kevin posts Kevin `500.00` and Beatriz `300.01` every month. Realized catch-up is `199.99` per month, `2399.88` over 12 months, instead of `2400.00`. The `0.12` remains inside the pending gap if `G` is recomputed from recognized capital.
- After catch-up, the same rule on an odd-cent 50/50 month makes Beatriz `0.01` ahead.

The economic size is small relative to `8293.00`. It is still a standing owner bias and must be chosen explicitly.

#### B.5 Interaction with `G` and gap inversion

If `G = 99.99`, `P = 100.00`, then EQ-8 gives `D_applied = 99.99` and exact attributions `99.995 / 0.005`.

| Rule | Posted Kevin / Beatriz | D_realized | G after if gap falls by D_realized |
|------|------------------------|-----------:|-----------------------------------:|
| B + HALF-UP Kevin | 100.00 / 0.00 | 100.00 | **−0.01** (gap inverted) |
| B + truncate Kevin | 99.99 / 0.01 | 99.98 | 0.01 remaining |

HALF-UP on Kevin can invert a remaining gap of `99.99`. The approved policy forbids overcompensation that inverts the gap. Any residual rule must therefore check `D_realized ≤ G`, not only `sum = P`.

A still worse terminal case is `G = 0.01`, `P = 800.00`:

```text
D_applied     = 0.01
exact Kevin   = 400.005
exact Beatriz = 399.995
```

Feasible cent postings with non-negative attributions and `Kevin ≥ Beatriz`:

| Posted Kevin | Posted Beatriz | D_realized | Effect on G = 0.01 |
|-------------:|---------------:|-----------:|--------------------|
| 400.00 | 400.00 | 0.00 | 0.01 remains |
| 400.01 | 399.99 | 0.02 | gap becomes **−0.01** |

No cent posting realizes `0.01` when `P` has even cents. If the system always refuses inversion, a `0.01` remainder can remain indefinitely whenever later `P` keeps even cent-parity. Approved Q-11.P5 requires that such a last cent that would invert equalization is conserved as pending and that the balance stays open until it can be resolved respecting the approved accounting priorities. Approved Q-11.P8 keeps that same pending treatment and adds that if no later operation allows resolving the cent, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. If a later operation can assign the pending cent without inverting equalization, Q-11.P8 assigns it under Q-11.P1 and Q-11.P2–P7. This terminal case is not created by B alone; A and C hit the same parity wall.

If instead `G = 0.01` and `P = 800.01`:

```text
Kevin = 400.01
Beatriz = 400.00
D_realized = 0.01
```

The gap closes exactly. Parity of `P` versus `G` decides whether the last cent can be applied.

### 2.4 Alternative C — Alternating residual

When a residual cent is required, alternate the owner who receives it.

A workable deterministic form:

1. Compute the exact split.
2. If both attributions are already cents, post them unchanged.
3. If a residual cent exists, assign it to the owner who did **not** receive the previous residual cent.
4. Persist the assignee on the period assessment so history does not depend on a live counter.

The first residual month still needs a starting assignee. Approved Q-11.P6 later names Kevin as that first recipient. The twelve-month illustration in C.2 that starts the first residual with Beatriz remains an evaluation of alternative C. It is not the approved starting sequence.

#### C.1 Named cases

The five named cases except `100.00 / 99.99` need no residual. For `100.00 / 99.99`:

| Residual assignee | Posted Kevin | Posted Beatriz | Sum | D_realized |
|-------------------|-------------:|---------------:|----:|-----------:|
| Kevin | 100.00 | 0.00 | 100.00 | 100.00 |
| Beatriz | 99.99 | 0.01 | 100.00 | 99.98 |

Same two feasible cent pairs as B. Alternation only chooses between them.

#### C.2 Twelve synthetic months, `P = 800.01`, `D_applied = 200.00`

Exact split every month: Kevin `500.005`, Beatriz `300.005`.

| Policy | Posted each month | Sum of D_realized over 12 months | Owner effect |
|--------|-------------------|---------------------------------:|--------------|
| B, residual always Beatriz (Kevin truncated) | 500.00 / 300.01 | 2399.88 | Beatriz +0.12 vs unrounded; catch-up slower by 0.12 |
| B, HALF-UP Kevin, residual label Beatriz | 500.01 / 300.00 | 2400.12 | Kevin +0.12; catch-up faster by 0.12 |
| C, alternate, first residual to Beatriz | 500.00/300.01 then 500.01/300.00, repeating | **2400.00** | Net residual 0.00 over an even count |

C conserves `P` every month and can cancel a standing bias over an even number of residual months. An odd number of residual months still leaves `0.01` with the last assignee.

#### C.3 Complexity, traceability, reproducibility

| Concern | Effect |
|---------|--------|
| Complexity | Needs a persisted “next residual owner” or a rule derived from stored period history |
| Traceability | An auditor must see why this month’s residual went to a given owner |
| Reproducibility | Recomputing from current policy plus a missing toggle can change a historical cent; the posted cents and the assignee must be stored |
| Reversals | A reversed residual month must restore the toggle, or later months drift |
| Gap inversion | Alternation can still select `D_realized > G` unless a safety check overrides the toggle |
| After catch-up | Alternation can still make Beatriz `0.01` ahead on a 50/50 residual month |

C is auditable if every period stores `P`, `D_applied`, posted attributions, `D_realized`, and residual assignee. It is harder to explain than a fixed assignee, and it adds state that B does not need. Approved Q-11.P6 later selects alternating assignment, with Kevin as the first recipient, and uses approved Q-11.P4 `residual_recipient` for that stored assignee. Approved Q-11.P7 later uses that same sequence to resolve equally close ties, with one residual consuming one turn. Approved Q-11.P8 later treats pending 0.01 EUR differentials. Approved Q-11.P9 later selects independent alternating sequences for residuals of 50/50 capital splits and 50/50 expense splits. Approved Q-11.P10 later chooses HALF-UP as the general rounding mode. Those earlier residual approvals do not themselves choose the general rounding mode. After P10, Q-11 is resolved and closed documentarily.

### 2.5 Alternative D — Higher internal precision, round only at period posting

Keep working amounts at more than two decimals. Round only when the period is posted.

This matches approved Q-11.P3 and [money-precision.md](money-precision.md): Decimal working precision, then whole-cent official accounting for persisted money and journal lines. Q-11.P3 does not itself choose the rounding mode used at that posting boundary. Approved Q-11.P10 later chooses HALF-UP as that general mode. Intermediate mortgage rates remain a separate Q-09 concern.

#### D.1 What D does solve

- Domain math can keep `99.995` until the posting step.
- PostgreSQL `NUMERIC` and TypeScript Decimal can compute `(P + D_applied) / 2` without IEEE-754 error.
- Intermediate mortgage rates remain a separate Q-09 concern; they already need higher working precision. Approved Q-11.P10 requires exact Decimal intermediate calculations and HALF-UP only at the accountable-cent boundary.

#### D.2 What D does not solve

The journal invariant is that every posted line is in cents and every entry balances. Proposed storage is money at scale 2. A posted capital line of `99.995` is not a valid EUR amount. Approved Q-11.P2 requires the two capital attributions to be posted in whole cents. Approved Q-11.P3 requires official accounting generally to record exclusively whole-cent amounts. Q-11.P3 does not keep sub-cent amounts on the official ledger.

If D means “round at each period posting”, a half-cent still has to become a cent at that posting. D then collapses to a posting rule at the boundary. Approved Q-11.P2 discards collapsing to independent rounding A. Higher precision without a residual rule does not conserve `P`.

If D is stretched to mean “keep sub-cent capital balances after posting”:

- `EQUITY.CAPITAL.*` would no longer be a cent ledger.
- Historical balances would not match bank-scale money.
- PostgreSQL money columns at scale 2 could not store the official balance.
- Reports would show millicents that owners cannot pay or reconcile.

#### D.3 Compatibility with the journal and historical balances

| Requirement | D as working precision only | D as posted sub-cent balances |
|-------------|-----------------------------|-------------------------------|
| Journal lines in cents | Compatible, and required by approved Q-11.P3 | Incompatible with approved Q-11.P3 |
| Sum of attributions = P | Only after a posting residual rule | Exact unrounded sum, unofficial scale |
| Historical reproducibility | Compatible if posted cents are stored | Requires a second unofficial capital scale |
| TypeScript / PostgreSQL Decimal | Compatible | Possible technically, rejected by approved whole-cent official accounting |
| EQ-8 formulas | Compatible as calculation | Changes the posted meaning of recognized capital |

D as Decimal internal calculation is now required by approved Q-11.P3. D remains insufficient as a **posting** policy by itself. Approved Q-11.P6–P9 supply the residual rules. Approved Q-11.P10 supplies HALF-UP as the general rounding mode at the whole-cent boundary. For equalization attributions, Q-11.P1–P8 prevail over independent HALF-UP rounding.

A related variant, not one of A–D as stated: carry unposted millicents in an off-journal residual bucket and release a full cent later. That can conserve cents over time, but it adds a new balance, delays recognition of `0.005`, and still needs a release rule when `P` itself must be fully attributed in the current month. It is recorded here only as a rejected-or-open variant, not as a selected design.

#### D.4 Named cases under D

If D computes exactly and then applies independent HALF-UP at posting, the `100.00 / 99.99` case again posts `100.00 + 0.01 = 100.01`. Approved Q-11.P2 discards that independent posting path. If D computes exactly and then applies residual assignment, D becomes B or C at posting. The named exact cases remain exact at any working precision.

### 2.6 Accumulation over several months

Synthetic sequence, starting gap `8293.00`, ordinary `D_target = 200.00`. These `P` values are illustrations, not bank amounts.

`P` sequence: `800.01`, `800.00`, `799.99`, `801.01`, `800.01`, `150.01`.

Half-cent months in this sequence: `800.01`, `799.99`, `801.01`, `800.01`.  
Exact months: `800.00` with `D_applied = 200.00`; `150.01` with `D_applied = 150.01`.

| Policy | After 6 months, attributed sum vs sum of P | Gap movement | Observation |
|--------|--------------------------------------------|--------------|-------------|
| A + HALF-UP | Attributed sum **exceeds** sum of P by `0.04` | Difference can look unchanged because both owners inflate | Capital is created |
| B + HALF-UP Kevin | Attributed sum equals sum of P | Catch-up `0.01` faster on each half-cent month | Can invert a tight `G` |
| B + residual always Beatriz | Attributed sum equals sum of P | Catch-up `0.01` slower on each half-cent month | Standing bias; remainder stays in `G` if `G` follows recognized capital |
| C alternating | Attributed sum equals sum of P | Net `D_realized` close to nominal over an even residual count | Needs stored assignee |
| D then A | Same as A | Same as A | Precision did not repair posting |

A 12-month run with every `P = 800.01`:

- A + HALF-UP attributes `9600.24` against principal `9600.12`. `0.12` is duplicated.
- B residual to Beatriz attributes `9600.12` and realizes `2399.88` of difference.
- C alternating attributes `9600.12` and realizes `2400.00` of difference.

If the same HALF-UP independent inflation continued for 42 synthetic months with odd-cent `P`, duplicated capital would be `0.42`. That figure is an illustration of A’s failure mode, not a forecast of the real schedule.

The pending gap must be recomputed from posted recognized capital after each period. Using nominal `D_applied` after a `0.01` cent adjustment would desynchronize the gap from the ledger.

---

## 3. Advantages and disadvantages

Evaluation uses the required criteria. “Yes” means the alternative can meet the criterion if implemented as specified. “No” means it fails the criterion on the examples above.

| Criterion | A Independent | B Residual to one owner | C Alternating residual | D Higher precision only |
|-----------|---------------|-------------------------|------------------------|-------------------------|
| Exact conservation of P | No, mode-dependent | Yes | Yes | Only if posting then uses B or C |
| No negative capital | Not guaranteed if a later plug is invented; named cases stayed ≥ 0 | Yes, if first owner is kept inside `[0, P]` | Yes, with the same bounds | Calculation can stay non-negative; posting still needs a rule |
| No lost or duplicated cents | No | Yes | Yes | No, unless a residual posting rule is added |
| Historical reproducibility | Weak: mode plus two independent rounds | Strong if posted cents are stored | Strong only if assignee and posted cents are stored | Weak if unrounded figures remain official |
| Ease of audit | Poor when sum ≠ P | High | Medium: extra state | Poor if journal scale and working scale diverge as official balances |
| PostgreSQL Decimal / TypeScript | Compatible | Compatible | Compatible | Compatible for calculation; scale-2 money columns cannot store official millicents |
| Double-entry journal | Fails when the attribution entry cannot balance to P | Compatible | Compatible | Compatible only at the cent posting boundary |

### 3.1 Alternative A

Advantages:

- Easy to describe: round each owner.
- Exact cases remain exact.

Disadvantages:

- Can create or destroy `0.01`.
- Result depends on the unapproved rounding mode.
- HALF-EVEN does not repair conservation.
- A journal entry that credits Kevin and Beatriz with a sum different from `P` breaks invariant 12 of the accounting journal.

### 3.2 Alternative B

Advantages:

- Conserves `P` exactly.
- No lost or duplicated cent.
- Stateless if the residual owner is fixed.
- Easy to recompute from stored `P` and the chosen rounding of the first owner.
- Fits scale-2 Decimal storage and a balanced capital-attribution entry.

Disadvantages:

- A permanent residual assignee creates a standing `0.01` bias.
- “Residual to Beatriz” is ambiguous until Kevin’s rounding is specified.
- HALF-UP on Kevin does not actually give Beatriz the residual cent.
- Truncating Kevin can make Beatriz `0.01` ahead after catch-up.
- A naive HALF-UP rule can invert a remaining gap.

### 3.3 Alternative C

Advantages:

- Conserves `P`.
- Reduces standing bias when residual months pair up.
- Still uses only cent postings.

Disadvantages:

- Needs persisted alternation state or an equivalent stored history rule.
- Harder to explain to owners.
- Reversals and corrections must keep the toggle consistent.
- Does not by itself prevent `D_realized > G`.
- An odd leftover residual month still favors one owner by `0.01`.

### 3.4 Alternative D

Advantages:

- Correct calculation discipline.
- Avoids floating-point error.
- Required by approved Q-11.P3 for internal monetary calculations.
- Already aligned with the money-precision direction.

Disadvantages:

- Does not decide the residual cent.
- Cannot be the official posted capital scale.
- Approved Q-11.P3 forbids official accounting of fractional cents.
- If misread as “keep millicents on the ledger”, it breaks journal, schema, historical cent balances, and Q-11.P3.

---

## 4. Accounting priorities and remaining proposal

### 4.1 Approved accounting priority — Q-11.P1

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

Both owners expressly approved the following accounting priority order for resolving rounding conflicts:

1. Conserve amortized principal `P` exactly.
2. Avoid negative capital attributions.
3. Prevent the posted differential from inverting or exceeding the pending equalization balance `G`.
4. Approach the target differential as closely as possible, accepting a `0.01` EUR deviation only when that deviation is mathematically inevitable.

Owner wording recorded with this approval:

1. Conservar exactamente el principal amortizado `P`.
2. Evitar atribuciones de capital negativas.
3. Impedir que el diferencial contabilizado invierta o supere el diferencial pendiente de igualación `G`.
4. Aproximar lo máximo posible el diferencial objetivo, aceptando una desviación de 0,01 € únicamente cuando sea matemáticamente inevitable.

Priority 1 restates the approved EQ-8 conservation rule at posting scale. Priority 2 restates the approved prohibition on negative attribution. Priority 3 restates the approved prohibition on overcompensation. Priority 4 acknowledges the parity constraint in section 1.3: when `P` and formula `D_applied` have opposite cent-parity, posted cents cannot realize `D_applied` exactly.

`D_applied` in the approved formula remains the calculated differential. The amount that changes recognized capital is the posted differential:

```text
D_calculated = min(D_target, P, G)     # approved EQ-8 formula; unchanged
D_posted     = Kevin_posted − Beatriz_posted
```

Under approved Q-11.P1, `D_posted` may differ from `D_calculated` by `0.01` only when exact equality is impossible in cents. The “target differential” in priority 4 is that calculated equalization differential after EQ-8 limits. EQ-8 and the 200.00 EUR monthly policy stay unchanged.

Limits of this approval, kept as pending Q-11 decisions except the later approved Q-11.P6 residual-assignment rule, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- This approval itself does not choose the residual-cent assignee or decide fixed versus alternating residual assignment. Q-11.P6 is approved separately below.
- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Closing cases with a pending differential of `0.01` EUR are not closed by this approval itself. Q-11.P8 is approved separately below.
- The residual of 50/50 splits is not decided by this approval itself. Q-11.P9 is approved separately below.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.

### 4.2 Approved joint determination — Q-11.P2

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

Both owners expressly discarded independent rounding of Kevin’s and Beatriz’s capital attributions.

The attributions must be determined jointly, guaranteeing that:

- Both attributions are posted in whole cents.
- The sum of both attributions equals amortized principal `P` exactly.
- Any residual cent is resolved by an explicit allocation rule.

Owner wording recorded with this approval:

Se descarta el redondeo independiente de las dos atribuciones de capital de Kevin y Beatriz.

Las atribuciones deben determinarse conjuntamente, garantizando que:

- Ambas se contabilicen en céntimos enteros.
- La suma de ambas atribuciones sea exactamente igual al principal amortizado `P`.
- Cualquier céntimo residual se resuelva mediante una regla explícita de asignación.

Approved Q-11.P2 applies to the two capital attributions of a period. It requires those posted attributions to be whole cents and to sum to `P`. Q-11.P3 is approved separately below as the general Decimal-calculation and whole-cent official-accounting rule.

The explicit allocation rule required by Q-11.P2 is not chosen by this approval. Q-11.P6 later supplies that explicit residual allocation rule for the equalization residual cent: alternating assignment between Kevin and Beatriz, starting with Kevin. Q-11.P7 later resolves ties between equally close cent pairs with that same sequence. The `0.01` EUR closing cases are not closed by this approval itself. Q-11.P8 is approved separately below. Residuals of 50/50 splits are decided separately as Q-11.P9.

P2 restates, at posting scale, the conservation of `P` already required by EQ-8 and by approved Q-11.P1 priority 1. EQ-8 and the 200.00 EUR monthly policy stay unchanged.

Limits of this approval, kept as pending Q-11 decisions except the later approved Q-11.P6 residual-assignment rule, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- This approval itself does not choose the residual-cent assignee or decide fixed versus alternating residual assignment. Q-11.P6 is approved separately below.
- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Closing cases with a pending differential of `0.01` EUR are not closed by this approval itself. Q-11.P8 is approved separately below.
- The residual of 50/50 splits is not decided by this approval itself. Q-11.P9 is approved separately below.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- Q-11.P3 is approved separately below.
- Q-11.P4 is approved separately below as the period-traceability requirement.
- Q-11.P5 is approved separately below as the last-cent inversion rule.
- Q-11.P6 is approved separately below as the alternating residual-cent assignment rule.
- Q-11.P7 is approved separately below as the equally close cent-pair tie rule.
- Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials.
- Q-11.P9 is approved separately below as the residuals in 50/50 splits.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.

### 4.3 Approved Decimal calculation and whole-cent accounting — Q-11.P3

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

Both owners expressly approved the following calculation and official-accounting rules:

1. Internal monetary calculations use exact decimal arithmetic (`Decimal`), avoiding errors derived from binary floating-point precision.
2. Official accounting records exclusively amounts expressed in whole cents. Fractional-cent postings are not allowed.

Owner wording recorded with this approval:

1. Los cálculos monetarios internos utilizarán aritmética decimal exacta (`Decimal`), evitando errores derivados de la precisión binaria de coma flotante.
2. La contabilidad oficial registrará exclusivamente importes expresados en céntimos enteros. No se permitirán contabilizaciones de fracciones de céntimo.

Internal working amounts may keep more than two decimals. Official journal amounts, recognized capital, and other official accounting figures are recorded only after they have been expressed as whole cents. Q-11.P3 does not decide **how** a sub-cent working amount is converted into a posted cent.

Approved Q-11.P2 already required the two capital attributions of a period to be posted jointly in whole cents that sum to `P`. Q-11.P3 is the general rule for internal calculation and official accounting. It does not replace P2, and it does not choose a residual allocation rule.

Limits of this approval, kept as pending Q-11 decisions except the later approved Q-11.P6 residual-assignment rule, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- This approval itself does not choose who receives the residual cent or decide fixed versus alternating residual assignment. Q-11.P6 is approved separately below.
- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Closing cases with a pending differential of `0.01` EUR are not closed by this approval itself. Q-11.P8 is approved separately below.
- Residuals of 50/50 capital or expense splits are not decided by this approval itself. Q-11.P9 is approved separately below.
- Q-11.P4 is approved separately below as the period-traceability requirement.
- Q-11.P5 is approved separately below as the last-cent inversion rule.
- Q-11.P6 is approved separately below as the alternating residual-cent assignment rule.
- Q-11.P7 is approved separately below as the equally close cent-pair tie rule.
- Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials.
- Q-11.P9 is approved separately below as the residuals in 50/50 splits.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.

### 4.4 Approved period traceability — Q-11.P4

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

`D_calculated` is the EQ-8 result `min(D_target, P, G)`. `D_posted` is the posted difference `kevin_allocation − beatriz_allocation`. `rounding_adjustment` records the difference between those two differentials. This approval does not choose a sign convention beyond that owner description, and it does not choose a rounding mode.

`residual_recipient` is retained **when a residual cent exists**. Recording the recipient of a given period does **not** by itself choose who receives the residual cent in general, and it does **not** decide whether assignment is fixed or alternating. Approved Q-11.P6 later requires that `residual_recipient` record who received the residual in each period under the alternating rule.

`rounding_policy_version` records which rounding-policy version was applied to that period. This approval itself does not select that policy’s residual assignee or general rounding mode. Approved Q-11.P6 later selects alternating residual-cent assignment. Historical period figures stay attached to the stored version and must not be rewritten when a later policy is chosen.

Q-11.P4 is a traceability requirement. It does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

Limits of this approval, kept as pending Q-11 decisions except the approved traceability fields, the later approved Q-11.P6 residual-assignment rule, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- This approval itself does not choose who receives the residual cent or decide fixed versus alternating residual assignment. Q-11.P6 is approved separately below.
- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Closing cases with a pending differential of `0.01` EUR are not closed by this approval itself. Q-11.P8 is approved separately below.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- Q-11.P5 is approved separately below as the last-cent inversion rule.
- Q-11.P6 is approved separately below as the alternating residual-cent assignment rule.
- Q-11.P7 is approved separately below as the equally close cent-pair tie rule.
- Q-11.P8 is approved separately below as the treatment of pending 0.01 EUR differentials.
- Q-11.P9 is approved separately below as the residuals in 50/50 splits.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.

### 4.5 Approved last-cent inversion rule — Q-11.P5

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

Approved Q-11.P5 applies when posting the last cent would invert equalization. It restates, for that last-cent case, the approved prohibitions on negative attribution and on exceeding the pending equalization differential. It does not force a write-off, does not allow inversion, and does not assign the conserved pending cent to an owner.

Q-11.P5 does **not** itself close the `0.01` EUR pending-differential cases as a class. Those cases are approved separately as Q-11.P8, including exact closes that parity does allow and remaining terminal handling after the balance stays open. Q-11.P4 still requires each period to retain the figures needed to audit the posted or conserved cent.

Limits of this approval, kept as pending Q-11 decisions except the approved last-cent inversion rule, the later approved Q-11.P6 residual-assignment rule, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- This approval itself does not choose who receives the residual cent or decide fixed versus alternating residual assignment. Q-11.P6 is approved separately below.
- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Cases with a pending differential of `0.01` EUR are not closed as a class by this approval itself. Q-11.P8 is approved separately below.
- Residuals of 50/50 capital or expense splits are not decided by this approval itself. Q-11.P9 is approved separately below.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- This approval itself does not close Q-11. Q-11.P10 later records Q-11 as resolved and closed documentarily.

Q-11.P5 does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

### 4.6 Approved alternating residual-cent assignment — Q-11.P6

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

A period that needs no residual assignment does not record a residual recipient and does not move the sequence. The next period that does need a residual assignment continues from the last recorded `residual_recipient`. Historical `residual_recipient` values stay attached to the stored period figures and must not be rewritten when a later policy is chosen.

Q-11.P6 is the explicit residual allocation rule required by Q-11.P2 for the equalization residual cent. It selects alternating assignment rather than a fixed assignee. It does not replace Q-11.P1 priorities, Q-11.P2 joint determination, Q-11.P3 Decimal and whole-cent accounting, Q-11.P4 period traceability, or Q-11.P5 last-cent inversion handling. Q-11.P7 later uses this same sequence to resolve equally close ties.

If posting the last cent would invert equalization, approved Q-11.P5 conserves that cent as pending. That conserved pending cent is not an assigned residual, is not recorded as a `residual_recipient`, and does not advance the alternating sequence. Q-11.P6 does **not** itself close the `0.01` EUR pending-differential cases as a class. Q-11.P8 is approved separately below as that treatment.

Q-11.P6 does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

Limits of this approval, kept as pending Q-11 decisions except the approved alternating residual-cent assignment, the later approved Q-11.P7 equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- This approval itself does not resolve ties between equally close assignments. Q-11.P7 is approved separately below.
- Cases with a pending differential of `0.01` EUR are not closed as a class by this approval itself. Q-11.P8 is approved separately below.
- Residuals of 50/50 capital or expense splits are not decided by this approval itself. Q-11.P9 is approved separately below. The Q-11.P9 sequences are independent of this equalization alternation.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- This approval itself does not close Q-11. Q-11.P10 later records Q-11 as resolved and closed documentarily.

### 4.7 Approved resolution of equally close cent-pair ties — Q-11.P7

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

Q-11.P7 uses the sequence already approved in Q-11.P6. It does not create a second alternation sequence. When two feasible whole-cent pairs are equally close to `D_calculated`, the owner whose current Q-11.P6 turn it is receives the residual cent, and that assignment selects the posted pair. The same residual event records `residual_recipient` once and advances the sequence once.

Approved Q-11.P1 priorities still apply before a free equally close choice is posted. If one of the two equally close pairs would invert or exceed `G`, that pair is not posted. Approved Q-11.P5 still forbids forcing a last-cent close that would invert equalization. A conserved pending cent is not an assigned residual and does not consume the alternation turn.

Q-11.P7 does **not** itself close the `0.01` EUR pending-differential cases as a class. Those cases are approved separately as Q-11.P8.

Q-11.P7 does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

Limits of this approval, kept as pending Q-11 decisions except the approved equally close tie rule, the later approved Q-11.P8 pending 0.01 EUR treatment, and the later approved Q-11.P9 residuals in 50/50 splits:

- Cases with a pending differential of `0.01` EUR are not closed as a class by this approval itself. Q-11.P8 is approved separately below.
- Residuals of 50/50 capital or expense splits are not decided by this approval itself. Q-11.P9 is approved separately below. The Q-11.P9 sequences are independent of this equalization alternation.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- This approval itself does not close Q-11. Q-11.P10 later records Q-11 as resolved and closed documentarily.

### 4.8 Approved treatment of pending 0.01 EUR differentials — Q-11.P8

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

Both owners expressly approved the treatment of pending 0.01 EUR differentials:

1. If the pending cent can be assigned without inverting equalization, it will be assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7.
2. If assigning the last cent would invert equalization, the close will not be forced. The cent will remain pending.
3. If there is no later operation that allows resolving it, the 0.01 EUR balance will remain open, without artificial adjustments or tolerance closures.

Owner wording recorded with this approval:

1. Si el céntimo pendiente puede asignarse sin invertir la igualación, se asignará respetando las prioridades de Q-11.P1 y las reglas de asignación de Q-11.P2–P7.
2. Si asignar el último céntimo provocaría invertir la igualación, no se forzará el cierre. El céntimo permanecerá pendiente.
3. Si no existe una operación posterior que permita resolverlo, el saldo de 0,01 € permanecerá abierto, sin ajustes artificiales ni cierres por tolerancia.

Q-11.P8 applies the already approved priorities and assignment rules to a pending 0.01 EUR differential. It does not modify Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, or Q-11.P7. If the pending cent can be assigned without inverting equalization, assignment still conserves `P`, stays non-negative, does not invert or exceed `G`, and uses joint whole-cent determination, alternating residual assignment, and equally close tie resolution as already approved. If assigning the last cent would invert equalization, approved Q-11.P5 still applies: the close is not forced, the cent stays pending, and a conserved pending cent is not an assigned residual and does not advance the Q-11.P6 sequence.

If a later period can assign that conserved pending cent without inverting equalization, Q-11.P8 assigns it under those same approved rules. If no later operation allows resolving it, the 0.01 EUR balance remains open. The system does not write the cent off, invent a compensating posting, or close the balance because the remainder is within a tolerance of 0.01 EUR.

Q-11.P4 still requires each period to retain the figures needed to audit a posted or conserved pending cent. Q-11.P8 does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

Limits of this approval, all kept as pending Q-11 decisions except the approved 0.01 EUR pending-differential treatment and the later approved Q-11.P9 residuals in 50/50 splits:

- Residuals of 50/50 capital or expense splits are not decided by this approval itself. Q-11.P9 is approved separately below.
- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- Q-11.P1 through Q-11.P7 stay approved and unmodified.
- This approval itself does not close Q-11. Q-11.P10 later records Q-11 as resolved and closed documentarily.

### 4.9 Approved residuals in 50/50 splits — Q-11.P9

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

Q-11.P9 decides the residual of 50/50 capital splits and 50/50 expense splits. It does not modify Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, or Q-11.P8. An equalization residual that is not a 50/50 capital or expense split remains under the Q-11.P6 and Q-11.P7 sequence. An odd-cent 50/50 split of `P` after recognized capitals are equal is a 50/50 capital residual under this decision and uses the independent capital counter, not the equalization sequence.

A 50/50 split with no residual does not record a residual recipient for that category and does not move that category’s counter. Historical residual assignments stay attached to the stored application figures and must not be rewritten when a later policy is chosen.

Q-11.P9 does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

Limits of this approval, except the approved 50/50 residual sequences and the later approved Q-11.P10 general rounding mode:

- This approval itself does not choose the general rounding mode. Q-11.P10 is approved separately below as HALF-UP.
- EQ-8 is not modified.
- The 200.00 EUR monthly target is not modified.
- Q-11.P1 through Q-11.P8 stay approved and unmodified.
- This approval itself does not close Q-11. Q-11.P10 later records Q-11 as resolved and closed documentarily.

### 4.10 Approved HALF-UP as the general monetary rounding mode — Q-11.P10

Status of this decision: **APROBADA POR AMBOS PROPIETARIOS** on 2026-12-21.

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

Approved Q-11.P10 is the general conversion rule at the accountable-cent boundary. An exact half-cent tie, such as `1.005`, posts as `1.01`. A result that is already an exact cent posts unchanged. Intermediate Decimal results may keep more than two decimals. Official accounting records only whole-cent amounts.

Q-11.P10 does not replace Q-11.P1 through Q-11.P9. Independent HALF-UP rounding of Kevin’s and Beatriz’s capital attributions remains discarded by Q-11.P2. Equalization posting still follows joint determination, conservation of `P`, non-negativity, non-inversion of `G`, alternating residual assignment, equally close tie resolution, and pending 0.01 EUR treatment. A 50/50 residual is assigned by the independent capital or expense sequence of Q-11.P9, not by rounding each owner’s half independently.

Historical records keep the amounts and the rounding-policy version with which they were generated. Adopting HALF-UP does not rewrite those historical amounts.

Q-11.P10 does not modify EQ-8 or the 200.00 EUR monthly target. It does not authorize Prisma models, migrations, interfaces, or other technical execution changes in this revision.

After this approval, no internal Q-11 decision remains pending. Q-11 is **RESUELTA / CERRADA DOCUMENTALMENTE**. Closing Q-11 does not approve Q-02 posting, funding, capital recognition timing, Q-09 schedule inputs, Q-28, EQ-M1, or other blockers external to Q-11.

### 4.11 What Q-11.P1 through Q-11.P10 select

| Item | Status under this revision |
|------|----------------------------|
| Alternating residual-cent assignment between Kevin and Beatriz, with Kevin as the first recipient | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P6 |
| Which of two equally close cent pairs is posted | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P7, using the Q-11.P6 alternating sequence; one residual consumes one turn |
| Treatment of pending `0.01` EUR differentials, including remaining terminal handling after a conserved pending cent | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P8 |
| Residual rule for 50/50 capital or expense splits | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P9, with independent alternating sequences starting with Kevin |
| General rounding mode | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P10: HALF-UP, half away from zero |
| The explicit residual allocation rule required by Q-11.P2 for the equalization residual cent | **APROBADA POR AMBOS PROPIETARIOS** as Q-11.P6 |
| Q-11.P5 last-cent inversion rule | **APROBADA POR AMBOS PROPIETARIOS** |
| EQ-8 formulas and limits | Unchanged and already approved |
| 200.00 EUR monthly difference | Unchanged and already approved |

Q-11.P2 requires that a residual cent be resolved by an explicit allocation rule. Approved Q-11.P6 defines that equalization residual rule as alternating assignment between Kevin and Beatriz, starting with Kevin. Approved Q-11.P7 resolves equally close whole-cent attribution-pair ties with that same sequence, and records that one residual consumes one alternation turn. Q-11.P3 requires Decimal internal calculations and whole-cent official accounting. Q-11.P4 requires each equalization period to retain the approved traceability fields, including `residual_recipient` when a residual cent exists. Q-11.P5 conserves a last cent as pending when posting it would invert equalization. Approved Q-11.P8 treats pending `0.01` EUR differentials: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending; a `0.01` EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures. Approved Q-11.P9 decides residuals of 50/50 capital splits and 50/50 expense splits with independent alternating sequences. Approved Q-11.P10 chooses HALF-UP as the general rounding mode, with Q-11.P1–P8 prevailing for equalization attributions and Q-11.P9 prevailing for 50/50 residuals.

### 4.12 Effect on alternatives A–D after Q-11.P1 through Q-11.P10

| Alternative | Effect under approved Q-11.P1 through Q-11.P10 |
|-------------|--------------------------------------------------------------------------------|
| A Independent rounding | **Discarded** by approved Q-11.P2. Also incompatible with P1 priority 1 whenever it fails to conserve `P`. Approved Q-11.P10 HALF-UP does not restore independent rounding of the two equalization attributions. |
| B Residual to one owner | **Not selected.** Approved Q-11.P6 chooses alternating assignment rather than a fixed residual owner. |
| C Alternating residual | **Selected** by approved Q-11.P6: assignment alternates between Kevin and Beatriz, Kevin is the first recipient, and the sequence advances only when a residual cent actually needs assignment. Approved Q-11.P7 uses that same sequence to resolve equally close cent-pair ties; one residual consumes one turn. Approved Q-11.P4 retains `residual_recipient` so later months do not depend on a live counter. Approved Q-11.P5 still forbids forcing a last-cent close that would invert equalization. Approved Q-11.P8 assigns a pending cent when that assignment does not invert equalization, and otherwise leaves a `0.01` EUR balance open without artificial adjustments or tolerance closures. Approved Q-11.P9 selects independent alternating sequences for 50/50 capital residuals and 50/50 expense residuals. Approved Q-11.P10 chooses HALF-UP as the general rounding mode. |
| D Higher working precision | **Required** as Decimal internal calculation by approved Q-11.P3. Official accounting still posts exclusively whole cents. Posting must determine the two attributions jointly under Q-11.P2. Approved Q-11.P10 chooses HALF-UP at the posting boundary, except where Q-11.P1–P9 prevail. Approved Q-11.P4 retains `D_calculated`, `D_posted`, `residual_recipient`, and `rounding_policy_version` for that posting boundary. Approved Q-11.P5 still applies at that posting boundary when the last cent would invert equalization. Approved Q-11.P6 assigns a residual cent by alternation when one actually needs assignment. Approved Q-11.P7 resolves an equally close cent-pair tie with that same sequence. Approved Q-11.P8 treats a pending `0.01` EUR differential at that same posting boundary. Approved Q-11.P9 assigns a 50/50 capital or expense residual with the independent counter of that category. |

### 4.13 Worked illustration of the approved priorities

These figures remain synthetic. They illustrate approved Q-11.P1 and Q-11.P2. Approved Q-11.P3 requires the posted amounts in these illustrations to be whole cents computed with Decimal arithmetic. Approved Q-11.P4 would retain those posted figures on the period. Approved Q-11.P5 applies when posting the last cent would invert equalization. Approved Q-11.P6 records alternating residual-cent assignment. Approved Q-11.P7 resolves equally close cent-pair ties with that same sequence. Approved Q-11.P8 treats a pending `0.01` EUR differential. Approved Q-11.P9 assigns residuals of 50/50 capital or expense splits with independent sequences. Approved Q-11.P10 chooses HALF-UP as the general rounding mode. These equalization illustrations follow Q-11.P1–P8, which prevail over independent HALF-UP rounding of the two attributions.

**Exact case.** `P = 800.00`, `D_calculated = 93.00`, `G` large enough:

```text
Kevin_posted   = 446.50
Beatriz_posted = 353.50
D_posted       = 93.00
sum            = 800.00
```

No residual exists. Priorities 1–4 are all met without a `0.01` deviation.

**Inevitable `0.01` deviation.** `P = 100.00`, `D_calculated = 99.99`, `G` large enough. Exact split `99.995 / 0.005`. Feasible cent pairs that conserve `P` and stay non-negative:

| Posted Kevin | Posted Beatriz | D_posted | Deviation from 99.99 |
|-------------:|---------------:|---------:|---------------------:|
| 100.00 | 0.00 | 100.00 | +0.01 |
| 99.99 | 0.01 | 99.98 | −0.01 |

Both pairs are equally close to the calculated differential. Choosing between them **is** choosing the residual assignee. Q-11.P1, Q-11.P2, Q-11.P3, Q-11.P4, and Q-11.P5 do not make that choice. Approved Q-11.P6 records alternating residual-cent assignment, with Kevin as the first recipient, and requires `residual_recipient` to record who received the residual. Approved Q-11.P7 resolves this equally close tie with that same sequence: the owner whose current turn it is receives the residual cent, and that assignment selects the posted pair. The same residual event consumes one alternation turn. If this is the first residual event, Kevin’s turn posts `100.00 / 0.00`. If the previous residual went to Kevin, Beatriz’s turn posts `99.99 / 0.01`. Q-11.P2 requires an explicit allocation rule. Q-11.P3 requires whole-cent posting of the chosen pair. Q-11.P4 records `residual_recipient` after a residual is assigned.

**`G` binds.** `P = 100.00`, `G = 99.99`, `D_calculated = 99.99`:

| Posted Kevin | Posted Beatriz | D_posted | Priority 3 |
|-------------:|---------------:|---------:|------------|
| 100.00 | 0.00 | 100.00 | Exceeds `G`; would invert the gap |
| 99.99 | 0.01 | 99.98 | `D_posted ≤ G`; `0.01` remains pending |

Under approved priority 3, the first pair is not allowed because `D_posted` would exceed `G`. The second pair is the only feasible pair in this illustration. That consequence follows from non-inversion, not from a free equally close choice. Approved Q-11.P2 still requires both attributions to be whole cents whose sum equals `P`. Approved Q-11.P3 still requires those posted amounts to be whole cents. Approved Q-11.P6 names Kevin as the first residual recipient when a residual actually needs assignment. Approved Q-11.P7 does not override priority 3. Approved Q-11.P8 keeps the remaining `0.01` pending because assigning that last cent would invert equalization. If a later operation can assign the pending cent without inverting equalization, Q-11.P8 assigns it under Q-11.P1 and Q-11.P2–P7. If no later operation allows resolving it, the `0.01` EUR balance remains open, without artificial adjustments or tolerance closures.

**Closing illustration under approved Q-11.P8.** `G = 0.01`, `P = 800.00`, `D_calculated = 0.01`. Exact split `400.005 / 399.995`. Feasible non-negative cent pairs:

| Posted Kevin | Posted Beatriz | D_posted | Effect on G = 0.01 |
|-------------:|---------------:|---------:|--------------------|
| 400.00 | 400.00 | 0.00 | 0.01 remains |
| 400.01 | 399.99 | 0.02 | Gap inverts to −0.01 |

Approved priority 3 forbids the inverting pair. Approved Q-11.P2 still requires the two attributions to be determined jointly in whole cents that sum to `P`. Approved Q-11.P3 still forbids posting the unrounded `400.005 / 399.995` split. Approved Q-11.P4 would retain the posted pair and differentials. Approved Q-11.P5 forbids forcing a close that would invert equalization, conserves the last cent as pending, forbids negative capital attributions, forbids exceeding the pending equalization differential, and keeps the balance open until it can be resolved respecting the approved accounting priorities. Approved Q-11.P8 keeps that same pending treatment: assigning the last cent would invert equalization, so the close is not forced and the cent remains pending. If no later operation allows resolving it, the `0.01` EUR balance remains open, without artificial adjustments or tolerance closures.

If instead `G = 0.01` and `P = 800.01`, the exact split `400.01 / 400.00` closes the gap with `D_posted = 0.01`. The pending cent can be assigned without inverting equalization, so approved Q-11.P8 assigns it. No residual choice arises.

### 4.14 Earlier analysis retained

Sections 1–3 remain the evaluation of A–D. Approved Q-11.P2 discards alternative A as a posting rule. Approved Q-11.P3 requires Decimal internal calculations and whole-cent official accounting. Approved Q-11.P4 requires each equalization period to retain the approved traceability fields. Approved Q-11.P5 conserves a last cent as pending when posting it would invert equalization. Approved Q-11.P6 selects alternating residual-cent assignment, with Kevin as the first recipient. Approved Q-11.P7 resolves equally close cent-pair ties with that same sequence, and records that one residual consumes one turn. Approved Q-11.P8 treats pending `0.01` EUR differentials. Approved Q-11.P9 selects independent alternating sequences for residuals of 50/50 capital splits and 50/50 expense splits. Approved Q-11.P10 chooses HALF-UP as the general rounding mode. The earlier technical notes that residual posting plus Decimal cents is the only family compatible with conservation are consistent with approved Q-11.P1 through Q-11.P10. Those notes are analysis of the alternatives. The owner approvals recorded in this revision decide the Q-11 items.

---

## 5. Approved Q-11.P1 through Q-11.P10, and documentary closure of Q-11

Q-11.P1 through Q-11.P10 are approved by both owners. No internal Q-11 decision remains pending. Q-11 is **RESUELTA / CERRADA DOCUMENTALMENTE**. Closing Q-11 does not resolve Q-02, funding, capital recognition timing, Q-09, or other blockers external to Q-11.

### 5.0 Decisions approved on 2026-12-21

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.P1 | Accounting priority for equalization rounding conflicts | **APROBADA POR AMBOS PROPIETARIOS.** Order: (1) conserve `P` exactly; (2) avoid negative capital attributions; (3) prevent the posted differential from inverting or exceeding pending `G`; (4) approach the target differential as closely as possible, accepting `0.01` EUR only when mathematically inevitable. EQ-8 and the 200.00 EUR monthly target stay unchanged. |
| Q-11.P2 | Joint determination of the two capital attributions | **APROBADA POR AMBOS PROPIETARIOS.** Independent rounding of Kevin’s and Beatriz’s capital attributions is discarded. The attributions must be determined jointly: both posted in whole cents; their sum equal to amortized principal `P` exactly; any residual cent resolved by an explicit allocation rule. This approval itself does not choose the residual assignee or fixed versus alternating assignment. Ties and `0.01` EUR closings are not chosen by this approval itself. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. |
| Q-11.P3 | Decimal internal calculations and whole-cent official accounting | **APROBADA POR AMBOS PROPIETARIOS.** Internal monetary calculations use exact Decimal arithmetic. Official accounting records exclusively whole-cent amounts. Fractional-cent postings are not allowed. The general rounding mode, equally close ties, `0.01` EUR closings, and 50/50 residuals are not chosen by this approval itself. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P4, Q-11.P5, Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. |
| Q-11.P4 | Period traceability for equalization | **APROBADA POR AMBOS PROPIETARIOS.** Each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. This approval itself does not choose who receives the residual cent or decide fixed versus alternating assignment. It does not resolve ties or `0.01` EUR closings, or choose the general rounding mode. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P5, Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. |
| Q-11.P5 | Last-cent close that would invert equalization | **APROBADA POR AMBOS PROPIETARIOS.** If posting the last cent would invert equalization: the close is not forced; the cent is conserved as pending; negative capital attributions are not allowed; the pending equalization differential is not exceeded; the balance remains open until it can be resolved respecting the approved accounting priorities. This approval itself does not choose the residual assignee or fixed versus alternating assignment. Equally close ties are not chosen by this approval itself. The `0.01` EUR pending-differential cases as a class, 50/50 residuals, and the general rounding mode are not chosen by this approval itself. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P6, Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. |
| Q-11.P6 | Alternating residual-cent assignment | **APROBADA POR AMBOS PROPIETARIOS.** Residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Sequence: first residual Kevin, second Beatriz, third Kevin, fourth Beatriz, and so on. Alternation advances only when a residual cent actually needs assignment. Periods without a residual cent do not alter the sequence. `residual_recipient` from Q-11.P4 records who received the residual in each period. Historical traceability is maintained. This approval itself does not resolve equally close ties. It does not close the `0.01` EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P7, Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. The Q-11.P9 sequences are independent of this equalization alternation. |
| Q-11.P7 | Resolution of equally close cent-pair ties | **APROBADA POR AMBOS PROPIETARIOS.** When two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Sequence: Kevin, Beatriz, Kevin, Beatriz, and so on. Tie resolution and residual-cent assignment belong to the same accounting event. One residual consumes a single alternation turn. The sequence does not advance twice because the tie was resolved and the residual assigned. Periods without a residual do not consume or modify the turn. This does not close the `0.01` EUR pending-differential cases as a class, decide 50/50 capital or expense residuals, or choose the general rounding mode. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P8, Q-11.P9, and Q-11.P10 are approved separately. The Q-11.P9 sequences are independent of this equalization alternation. |
| Q-11.P8 | Treatment of pending 0.01 EUR differentials | **APROBADA POR AMBOS PROPIETARIOS.** If the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. This does not decide 50/50 capital or expense residuals, or choose the general rounding mode. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P1 through Q-11.P7 stay approved and unmodified. Q-11.P9 and Q-11.P10 are approved separately. |
| Q-11.P9 | Residuals in 50/50 splits | **APROBADA POR AMBOS PROPIETARIOS.** Two independent alternating sequences are approved. For 50/50 capital splits: first residual Kevin, second Beatriz, third Kevin, continue alternating, with an independent counter for this category. For 50/50 expense splits: first residual Kevin, second Beatriz, third Kevin, continue alternating, with an independent counter for this category. Each counter advances exclusively when a real residual exists. Exact splits without a residual do not consume or modify the turn. The capital and expense sequences are independent of each other. Both sequences are independent of the equalization alternation defined in Q-11.P6 and Q-11.P7. These rules are not used to modify EQ-8 or the 200.00 EUR monthly target. This approval itself does not choose the general rounding mode. Q-11.P1 through Q-11.P8 stay approved and unmodified. Q-11.P10 is approved separately. |
| Q-11.P10 | HALF-UP as the general monetary rounding mode | **APROBADA POR AMBOS PROPIETARIOS.** HALF-UP is the general mode for converting Decimal monetary results into two-decimal accountable amounts. Exact ties round away from zero. Fractional-cent postings are not allowed. Q-11.P1–P8 prevail over HALF-UP for equalization attributions; Kevin’s and Beatriz’s capital attributions are not independently rounded. Q-11.P9 prevails over HALF-UP for 50/50 residuals; the independent capital and expense sequences stay in force. Intermediate calculations keep exact Decimal arithmetic, with no premature rounding. Historical records are not recalculated automatically; their amounts and the rounding policy with which they were generated stay in force. EQ-8 and the 200.00 EUR monthly target stay unchanged. Q-11.P1 through Q-11.P9 stay approved and unmodified. |

Approval of Q-11.P1 through Q-11.P10 resolves and closes Q-11 documentarily. Closing Q-11 does not approve Q-02 posting, funding, capital recognition timing, Q-09, or other blockers external to Q-11.

### 5.1 Proposal still awaiting confirmation

No remaining Q-11.P technical criterion from P1–P10 is awaiting confirmation.

### 5.2 Decisions intentionally left unselected

No internal Q-11 decision remains unselected.

### 5.2.5 General rounding mode resolved by Q-11.P10

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.mode | General rounding mode for converting Decimal monetary results into two-decimal accountable amounts | HALF-UP, half away from zero. Q-11.P1–P8 prevail for equalization attributions. Q-11.P9 prevails for 50/50 residuals. Historical records keep the amounts and rounding policy with which they were generated. |

### 5.2.1 Residual-assignment items resolved by Q-11.P6

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.EQ-b | Residual-cent recipient when one exists | Alternating assignment between Kevin and Beatriz. Kevin is the first recipient. |
| Q-11.EQ-b2 | Fixed assignment or alternating assignment | Alternating assignment. Periods without a residual cent do not alter the sequence. |

### 5.2.2 Equally close tie item resolved by Q-11.P7

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.EQ-c | When two whole-cent attribution pairs are equally close to `D_calculated`, which pair is posted | The tie is resolved with the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual assignment are the same accounting event, and one residual consumes one alternation turn. |

### 5.2.3 Pending 0.01 EUR differential item resolved by Q-11.P8

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.EQ-e | Cases with a pending differential of `0.01` EUR | If the pending cent can be assigned without inverting equalization, it is assigned respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. |

### 5.2.4 Residuals in 50/50 splits resolved by Q-11.P9

| ID | Decision | Approved outcome |
|----|----------|------------------|
| Q-11.EQ-f | After recognized capitals are equal, residual rule for an odd-cent 50/50 split of `P` | Independent alternating 50/50 capital sequence: first residual Kevin, second Beatriz, third Kevin, continue alternating. The capital counter advances only when a real residual exists. Exact splits without a residual do not consume or modify the turn. This sequence is independent of the expense sequence and of the Q-11.P6 / Q-11.P7 equalization sequence. |
| Q-11.alloc | Residual rule for 50/50 expense allocation | Independent alternating 50/50 expense sequence: first residual Kevin, second Beatriz, third Kevin, continue alternating. The expense counter advances only when a real residual exists. Exact splits without a residual do not consume or modify the turn. This sequence is independent of the capital sequence and of the Q-11.P6 / Q-11.P7 equalization sequence. |

### 5.3 Items that remain blocked outside Q-11

Q-11 is resolved and closed documentarily. Official execution remains blocked on items external to Q-11:

- official equalization execution stays blocked on Q-02, funding, and capital recognition timing;
- Q-11.P1 remains approved and in force as an accounting priority;
- Q-11.P2 remains approved and in force as the joint-determination posting rule for the two capital attributions;
- Q-11.P3 remains approved and in force as the Decimal-calculation and whole-cent official-accounting rule;
- Q-11.P4 remains approved and in force as the period-traceability requirement;
- Q-11.P5 remains approved and in force as the last-cent inversion rule;
- Q-11.P6 remains approved and in force as the alternating residual-cent assignment rule, with Kevin as the first recipient;
- Q-11.P7 remains approved and in force as the equally close cent-pair tie rule, using the Q-11.P6 sequence, with one residual consuming one turn;
- Q-11.P8 remains approved and in force as the treatment of pending 0.01 EUR differentials;
- Q-11.P9 remains approved and in force as the residuals in 50/50 splits, with independent capital and expense sequences starting with Kevin;
- Q-11.P10 remains approved and in force as HALF-UP, the general monetary rounding mode, with the approved exceptions and priorities;
- EQ-8 remains approved and unchanged;
- the 200.00 EUR monthly difference remains approved and unchanged;
- remaining Q-02 still gates posting of initial recognized capital. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02;
- Q-09 still gates the real monthly installment, rate convention, and schedule inputs;
- no implementation may invent a rounding mode. Approved HALF-UP is the mode to apply, subject to Q-11.P1–P9.

---

## 6. Dependencies

### 6.1 EQ-8

EQ-8 is approved and is not reopened by this workshop.

EQ-8 already decides:

- `D_applied = min(D_target, P, G)`
- Kevin `(P + D_applied) / 2`, Beatriz `(P − D_applied) / 2`
- no negative attribution
- sum equals `P`
- unapplied remainder stays pending
- interest excluded

EQ-8 left rounding to Q-11. This workshop shows that EQ-8’s exact formulas can produce half-cents. Approved Q-11.P1 preserves EQ-8 conservation and non-negativity at posting scale. Approved Q-11.P2 requires the two capital attributions to be determined jointly as whole cents whose sum equals `P`. Approved Q-11.P3 requires Decimal internal calculations and whole-cent official accounting. Approved Q-11.P4 requires each equalization period to retain `P`, `D_calculated` after EQ-8 limits, `D_posted`, the final attributions, residual recipient when a residual cent exists, rounding adjustment, and rounding-policy version. Approved Q-11.P5 keeps the pending equalization balance open when posting the last cent would invert equalization. Approved Q-11.P6 assigns a residual cent by alternation between Kevin and Beatriz when one actually needs assignment. Approved Q-11.P7 resolves equally close cent-pair ties with that same sequence, and records that one residual consumes one turn. Approved Q-11.P8 treats pending 0.01 EUR differentials. Approved Q-11.P9 decides residuals of 50/50 capital and expense splits and is not used to modify EQ-8. Approved Q-11.P10 chooses HALF-UP as the general rounding mode and does not change `D_target`, the `min` limit, or the exclusion of interest. Neither Q-11.P1 through Q-11.P10 changes those EQ-8 figures. EQ-8 remains approved independently of Q-11.

When `P < D_target` and `D_applied = P`, EQ-8 months are already exact cents. The cent problem appears mainly when both owners receive a positive share of `P`.

### 6.2 Q-02

Q-02 still gates journal posting of the approved initial recognized capital: Kevin `26407.00`, Beatriz `34700.00`, starting gap `8293.00`. Approved Q-02.P1 records documentary evidence and dual approval of initial capital. Approved Q-02.P2 records the review-status catalog and separates `APPROVED` from `POSTED`. Approved Q-02.P3 records the procedure when approval is withheld or refused. Approved Q-02.P4 records one recognition journal entry per initial-capital concept. Approved Q-02.P5 records the supporting-document acceptance criteria. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5 and without modifying Q-11. Approved Q-02.P7 requires an explicit transition graph among the review statuses and does not itself approve the candidate transitions (now approved as T-01 through T-58 on 2026-12-25) or modify Q-11. Approved T-00 and T-59 do not modify Q-11. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. None of those decisions closes Q-02. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those currently identified amounts are already posted. Dual approval does not automatically generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry.

Q-11 does not change those amounts. Monthly equalization cents apply only after recognition and funding rules allow attribution of `P`. Until remaining Q-02 posts the initials, official `G` is not yet the recognized-capital gap. Synthetic examples in this workshop do not authorize posting.

If Q-02 later posts the approved initials, those amounts are already cents. They do not themselves create a half-cent. The starting gap `8293.00` has even cent-parity. A later odd-cent `P` or odd-cent remaining `G` can still create a Q-11 residual.

### 6.3 Accounting journal

The proposed journal requires:

- every line in EUR cents;
- every entry balanced;
- capital attribution of monthly `P` summing to `P`;
- no negative capital attribution;
- immutable posted lines, with corrections by reversal.

Approved Q-11.P3 now requires official accounting to record exclusively whole-cent amounts. A posting that credits Kevin `100.00` and Beatriz `0.01` against principal `100.00` cannot balance. A posting that credits `99.995` is a fractional-cent amount and is not allowed.

Compatible posting shape, once funding and recognition allow attribution, remains an attribution entry whose owner credits sum to `P`. Example structure only, not an approved rounding result:

```text
Dr EQUITY.CAPITAL_CLEARING     P
Cr EQUITY.CAPITAL.kevin        Kevin_posted
Cr EQUITY.CAPITAL.partner      Beatriz_posted
```

Approved Q-11.P4 requires each equalization period to retain `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Approved Q-11.P6 uses `residual_recipient` to record who received an assigned residual. Approved Q-11.P7 records that same residual once when an equally close tie is resolved. Approved Q-11.P8 keeps a conserved pending 0.01 EUR cent with the remaining equalization balance until it can be assigned without inverting equalization, and does not close that balance by a tolerance. Approved Q-11.P9 assigns a residual of a 50/50 capital or expense split with the independent counter of that category and does not use that assignment to modify EQ-8 or the 200.00 EUR monthly target. Approved Q-11.P10 converts Decimal monetary results to whole-cent accountable amounts with HALF-UP, except where Q-11.P1–P9 prevail. Historical journal amounts keep the rounding policy with which they were generated. The gap after the period is derived from the capital accounts, not stored as a second conflicting total. This workshop does not authorize Prisma models or migrations for those fields.

Remaining Q-02 still gates initial recognition lines. This workshop does not authorize those lines. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not authorize those lines either.

### 6.4 Other open items that remain distinct

| Item | Relation to this workshop |
|------|---------------------------|
| Q-09 | Real monthly `P` is unknown. Cent examples stay synthetic. Rate convention and day-count remain Q-09. Approved Q-11.P10 HALF-UP converts a Decimal interest result to cents after exact intermediate calculation; it does not decide the rate convention. |
| Q-22 / Q-23 / EQ-3 | Funding and recognition timing decide **when** `P` is attributed, not how a half-cent is posted. |
| Q-28 | Bank principal cents remain the source of `P`. The system must not alter bank `P` to avoid a residual. |
| ADR-0002 | Decimal money is required. Approved Q-11.P3 records Decimal internal calculations and whole-cent official accounting. Approved Q-11.P10 records HALF-UP as the general rounding mode. Closing Q-11 does not by itself authorize money-feature implementation while other blockers remain. |

---

## 7. What this workshop does and does not do

This revision records Q-11.P1 through Q-11.P10 as **APROBADA POR AMBOS PROPIETARIOS**. Q-11 is **RESUELTA / CERRADA DOCUMENTALMENTE**.

It does not:

- modify the 200.00 EUR policy or EQ-8;
- approve Q-02 posting;
- approve funding or capital recognition timing;
- approve Q-09 schedule inputs, rate convention, or the real installment amount;
- implement calculations, schema, Prisma models, migrations, interfaces, or UI.

Equalization execution remains blocked on Q-02, funding, and capital recognition timing. Mortgage schedule execution remains blocked on Q-09 and the other mortgage blockers. Closing Q-11 does not lift those external blockers.
