# ADR-0008: Historical immutability and effective-dated rules

- Status: **proposed**
- Date: 2026-12-21
- Related domain: [specs/01-domain/historical-data.md](../../../specs/01-domain/historical-data.md), [specs/01-domain/reversals-and-corrections.md](../../../specs/01-domain/reversals-and-corrections.md)

## Context

Constitution and product principles require:

- Historical allocation rules never retroactively overwritten
- Reconciled transactions never deleted
- Corrections auditable
- Balances reproducible from ledger entries

Historical reports must also keep the seven financial layers distinct as of a date. A later legal-share record or a later allocation rule must not rewrite earlier capital, cash, or expense history.

## Decision

1. **AllocationRule** (and equalization policies) are effective-dated. Changes insert new versions; past versions keep original percentages.
2. Applied allocation cents are stored on `AllocationApplication` so as-of reports do not depend on the current rule.
3. **Reconciled** transactions and their settled journal lines are immutable. Corrections use reversals/adjustments plus AuditLog.
4. **Recognized CapitalContribution** amounts are not edited in place; reverse and re-recognize.
5. **Mortgage amortization** history is versioned when extraordinary repayments change the future schedule; past posted periods remain.
6. As-of reports apply the rules, applications, and journal entries effective for each historical date — never the “current” rule alone.
7. AuditLog and EqualizationEntry are append-only.
8. Legal ownership, once specified, is effective-dated and does not relabel historical capital as ownership.
9. Opening/backfill must not invent bank movements to force approved capital figures or the 8293.00 gap.
10. Equalization duration is not a stored 42-month constant. Each period stores the then-current remaining balance. A later policy change inserts a new version and does not rewrite past entries.
11. Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Those stored period figures stay attached to the rounding-policy version applied at posting and are not rewritten when a later policy is chosen. Approved Q-11.P10 HALF-UP does not rewrite those historical amounts.
12. Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. A conserved pending cent and any later close stay attached to the stored period figures.
13. Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. Historical `residual_recipient` values stay attached to the stored period figures.
14. Approved Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual assignment belong to the same accounting event, and one residual consumes a single alternation turn. Historical posted pairs stay attached to the stored period figures.
15. Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. A later assignment of that conserved cent, or a remaining open 0.01 EUR balance, stays attached to the stored period figures.
16. Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences, one for 50/50 capital residuals and one for 50/50 expense residuals. Each sequence starts with Kevin and advances only when a real residual exists. Historical residual assignments stay attached to the stored application figures and are not rewritten when a later policy is chosen. These sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence.
17. Approved Q-11.P10: HALF-UP is the general monetary rounding mode. Historical records are not recalculated automatically when HALF-UP is adopted. Their amounts and the rounding-policy version with which they were generated stay in force. Q-11 is resolved and closed documentarily. Closing Q-11 does not rewrite historical amounts.
18. Approved Q-02.P2: later corrections of initial-capital concepts preserve history. Previous approvals, declarations, evidence, and decisions are never silently overwritten. A substituted concept is `SUPERSEDED` and keeps its traceability and a reference to the version that replaces it. This does not authorize posting of the currently identified initial amounts and does not close Q-02.
19. Approved Q-02.P3: a rejected initial-capital concept becomes `REJECTED` and cannot generate any journal entry. Reprocessing requires a new corrected version that keeps a reference to the previous concept and its complete history. Approvals, rejections, declarations, and evidence of previous versions are never overwritten and are never automatically transferred. This does not modify Q-02.P1 or Q-02.P2, does not authorize posting of the currently identified initial amounts, and does not close Q-02.
20. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Correction or substitution of one concept does not silently modify other concepts or their recognition entries. The history of corrections and the relationships between versions is preserved according to the already approved historical-immutability decisions. This does not modify Q-02.P1, Q-02.P2, or Q-02.P3, does not authorize posting of the currently identified initial amounts, and does not close Q-02.
21. Approved Q-02.P5: supporting-document traceability retains the document reference, type, amount, date, concept, attributed payer, and review result. Incomplete, ambiguous, or contradictory documents require additional review. Previous document references and review results are not silently overwritten. Documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. This does not modify Q-02.P1, Q-02.P2, Q-02.P3, or Q-02.P4, does not authorize posting of the currently identified initial amounts, and does not close Q-02.
22. Approved Q-02.P6: later, non-initial capital contributions keep their traceability, evidence, approvals, and versions. Historical records are not modified retroactively. Each later contribution keeps its real date. Extending Q-02.P1 through Q-02.P5 to later contributions does not modify, recalculate, or reopen already identified initial-capital concepts. This does not modify Q-02.P1 through Q-02.P5, does not authorize posting of the currently identified initial amounts, and does not close Q-02.
23. Approved Q-02.P7: every review-status transition must be defined, justified, and audited, including its effects on history and versions. Historical immutability remains in force. Previous approvals, evidence, and decisions are not overwritten. T-01 through T-58 were approved on 2026-12-25; see specs/01-domain/capital-concept-transition-graph.md. This does not modify Q-02.P1 through Q-02.P6, does not authorize posting of the currently identified initial amounts, and does not close Q-02.
24. Approved T-00: creation of a new capital concept is recorded in history and does not generate a journal entry. T-00 does not assign `DRAFT` to any currently identified initial concept.
25. Approved T-59: mere passage of time does not create a new version. Later approvals and rejections require explicit and audited actions. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. This does not close Q-02.

## Consequences

- Slightly more rows and query complexity
- Stable historical reports and auditability
- Feature specs must define correction UX around reversals, not inline edits of reconciled data

## Alternatives considered

- Mutable “current rule” only: rejected (breaks history)
- Soft-delete reconciled transactions: rejected
- Rebuild all history on rule change: rejected
