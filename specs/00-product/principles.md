# Product Principles

Separation of **approved** requirements from **proposed** decisions.

## Approved requirements

Taken from product vision, financial domain rules, and project constitution.

1. The application is private and serves two co-owners only.
2. Bank balance, household expenses, mortgage interest, mortgage principal repayment, individual contributions, legal ownership, property equity, and internal equalization balance must never be treated as interchangeable.
3. Expenses and capital contributions remain separate.
4. Every financial transaction has an explicit classification.
5. Funding attribution to an owner must be recorded explicitly; it must not be inferred from the joint account alone.
6. Approved initial eligible-capital amounts are Kevin 26407 EUR and Beatriz 34700 EUR. Journal posting of that recognition remains gated on remaining Q-02 completion. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any recognition entry. Approved Q-02.P2 records the review-status catalog. `APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate a recognition journal entry. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: the supporting-document catalog is expanded and acceptance criteria are recorded; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition journal entry. Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions; later contributions keep their own classification and real date; extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Approved Q-02.P7: the lifecycle of capital concepts must have an explicit, justified, and audited transition graph among the Q-02.P2 states; candidate transitions are not approved by that principle. Approved T-00: every new capital concept is born in `DRAFT` and creation does not generate a journal entry. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`; mere passage of time does not generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Eligibility does not imply accounting recognition. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those amounts are already posted. T-00 does not assign `DRAFT` to the currently identified initial concepts.
7. Default expense allocation is 50/50 for mortgage interest, shared mortgage expenses, community, IBI, home insurance, utilities, and maintenance.
8. Allocation rules are configurable by category and effective date; historical rules are not retroactively overwritten.
9. Capital equalization objective: equalize accumulated recognized capital of both owners. Approved MVP policy: monthly net capital-contribution difference of 200 EUR in favor of Kevin. Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz, with Kevin as the first recipient. Approved Q-11.P7: equally close whole-cent attribution-pair ties are resolved with that same sequence, and one residual consumes one turn. Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting Q-11.P1 priorities and Q-11.P2–P7 assignment rules; if assigning the last cent would invert equalization, the close is not forced and the cent remains pending; if no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. Approved Q-11.P9: residuals of 50/50 capital and expense splits use independent alternating sequences, each starting with Kevin, each advancing only when a real residual exists, independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence. Q-11.P9 is not used to modify EQ-8 or the 200.00 EUR monthly target. Approved Q-11.P10: HALF-UP is the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11.P9 prevails over HALF-UP for 50/50 residuals. Q-11 is resolved and closed documentarily. Closing Q-11 does not resolve Q-02 or funding. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not close Q-02.
10. Eligible capital includes every listed initial-contribution concept, owner-funded mortgage principal, extraordinary principal repayments, and explicitly approved capital contributions.
11. Mortgage interest is never eligible capital. Later ordinary taxes, community fees, utilities, insurance, and ordinary maintenance remain ineligible. The initial-schedule approval of ITP and first-year insurance does not change those ordinary rules.
12. Reconciled transactions are never deleted; corrections are auditable.
13. Transfers must not create artificial income or expenses.
14. Every balance must be reproducible from underlying ledger entries. Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, the final attributions, residual recipient when a residual cent exists, rounding adjustment, and rounding-policy version. Approved Q-11.P6 uses that residual recipient field to record alternating residual-cent assignment. Approved Q-11.P7 records that same residual once when an equally close tie is resolved.
15. Monetary calculations use Decimal arithmetic, never JavaScript floating-point. Approved Q-11.P3: internal monetary calculations use exact Decimal arithmetic; official accounting records exclusively whole-cent amounts; fractional-cent postings are not allowed. Approved Q-11.P10: HALF-UP is the general rounding mode; exact ties round away from zero; intermediate calculations keep exact Decimal arithmetic with no premature rounding.
16. Spec-Driven Development: no undocumented business rules; no invented financial data; approval before implementation.
17. Deploy on UGREEN DXP2800 with Docker Compose; private access via Tailscale; PostgreSQL not public.

## Financial inputs

| Item | Value | Notes |
|------|-------|-------|
| Purchase price | 280000 EUR | Declared |
| Valuation | 315000 EUR | Declared; equity formula TBD |
| Mortgage principal | 252000 EUR | Declared |
| Interest | 2.05% fixed | Declared |
| Term | 30 years / 360 months | Declared |
| Start date | 2026-10-16 | Declared |
| Kevin initial eligible capital | 26407 EUR | Amounts, line items, and eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting pending; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md |
| Beatriz initial eligible capital | 34700 EUR | Amounts, line items, and eligibility approved; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting pending; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md |
| Combined initial eligible capital | 61107 EUR | Arithmetic consequence of approved amounts |
| Initial difference | 8293 EUR in favor of Beatriz | Approved starting difference |
| Purchase-price cash inside initials | 28000 EUR | Arras 20000 EUR + entrada no financiada 8000 EUR; eligible initial capital |
| Other payments and expenses inside initials | 33107 EUR | Distinct from the 28000 EUR purchase-price cash; eligible initial capital for this approved schedule |
| Monthly equalization difference | 200 EUR in favor of Kevin | Approved MVP policy; last period limited to remaining balance |

## Proposed decisions (not approved for implementation)

1. Use an auditable double-entry ledger (or equivalent immutable balanced journal) as the accounting core — see ADR-0003.
2. Display and storage details for EUR money. Official accounting already records exclusively whole-cent amounts (approved Q-11.P3). HALF-UP is the approved general rounding mode (Q-11.P10).
3. Application-level authentication in addition to Tailscale network isolation — see ADR-0005.
4. Catalog of alternative equalization mechanisms remains available for a later approved policy change — [specs/01-domain/equalization.md](../01-domain/equalization.md) and ADR-0007. The MVP mechanism is already approved: 200 EUR monthly net capital difference in favor of Kevin, with EQ-8 limiting the applied differential by amortized principal and by the pending equalization balance. Future policy changes and funding remain open. Q-11 is resolved and closed documentarily.
5. Exact property equity formula (valuation vs purchase price; treatment of costs; timing).
6. Beatriz auth identity mapping (Q-13). Display name confirmed as Beatriz.
7. Legal ownership share vs expense share vs capital share (may differ).
8. Funding default for joint outflows; auto-recognize owner-funded principal; transfer↔principal linkage (ADR-0006).
9. Seven-layer separation as a domain invariant (ADR-0009).
10. Capital recognition timing: application, contribution-in, or linked funding trail (ADR-0010 / Q-22).
11. Inter-owner expense settlement as a balance distinct from capital equalization (Q-21).
12. Opening journal recipe for bank cash, mortgage liability, and property asset (Q-24).
13. Monthly mortgage installment amount and schedule parameters (Q-09); do not invent.

## Explicit non-goals (for this initialization phase)

- Implementing domain services or UI flows
- Creating Prisma migrations
- Hardcoding live balances into components
- Committing real bank exports or personal documents
