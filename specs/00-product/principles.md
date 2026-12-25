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
| Valuation | 315000 EUR | Declared; optional market equity in reports (Q-16) |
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

## Approved on 2026-12-25 (MVP defaults delegation)

See [mvp/spec.md](mvp/spec.md) and [docs/decisions/2026-12-25-mvp-defaults-delegation.md](../../docs/decisions/2026-12-25-mvp-defaults-delegation.md).

1. **CR-C FundingTrail** capital recognition (ADR-0010 accepted); default `unattributed` funding (CA-1); no auto-`POSTED` on installment principal (CA-2).
2. **Tailscale + Argon2id** app authentication (ADR-0005); equal admins with dual capital approval (Q-15); owner emails from env (Q-13).
3. **Equalization** targets recognized eligible capital only (Q-04); Beatriz contributions during catch-up dynamically widen `G` (EQ-5/6); manual policy confirmations (EQ-7); versioned `EqualizationPolicy` for future changes.
4. **Banking:** joint account MVP + `external_owner_payment`; CSV profiles; SHA-256 duplicate key; income catalog; booking date default.
5. **Mortgage:** French amortization `annualRate/12` HALF-UP; bank actuals win; EQ-M1 default `REDUCE_TERM`; installment/payment day **runtime config**.
6. **Equity report:** book/cost vs optional market equity (Q-16); EUR-only (Q-20); opening journal recipe (Q-24) from runtime bank balance.
7. **Expense settlement view** separate from `G` (Q-21); four MVP reports (Q-19); document storage and backup targets (Q-17, Q-18).

## Proposed decisions (not approved for implementation)

1. Use an auditable double-entry ledger (or equivalent immutable balanced journal) as the accounting core — see ADR-0003 (architecture direction; MVP implements journal behavior per Q-02.P4).
2. Seven-layer separation as a domain invariant (ADR-0009).
3. Catalog of alternative equalization mechanisms beyond the approved 200 EUR policy — [equalization.md](../01-domain/equalization.md) §5.
4. **Q-02** operational posting of initial concepts (transition graph **T-01–T-58** approved 2026-12-25).
5. Monthly mortgage installment amount and payment calendar — **runtime configuration**; method approved, values not in repository.

## Explicit non-goals (for this initialization phase)

- Implementing domain services or UI flows
- Creating Prisma migrations
- Hardcoding live balances into components
- Committing real bank exports or personal documents
