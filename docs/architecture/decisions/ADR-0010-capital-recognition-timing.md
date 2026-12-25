# ADR-0010: Capital recognition timing and funding trail

- Status: **proposed / undecided**
- Date: 2026-12-21
- Related open questions: Q-07, Q-22, Q-23, CA-2, CA-3
- Related domain: [specs/01-domain/capital-attribution.md](../../../specs/01-domain/capital-attribution.md)
- Related ADRs: ADR-0003, ADR-0006

## Context

Owner money often reaches an eligible use in two bank events: a transfer into the joint account, then a mortgage principal payment. If both events recognize capital, the same euro is counted twice. If neither event records funding, equalization cannot progress even when an owner actually paid.

Product rules say:

- Mortgage principal actually funded by an owner is eligible capital
- Funding must be explicit
- Transfers must not create artificial income or expense
- Additional eligible capital from Kevin must be recordable
- Monthly amortized capital is attributed under the approved equalization formula, including EQ-8, once funding and recognition rules allow it

They do not say whether capital is recognized on inflow, on application, or only through a linked trail.

## Decision

No timing model is selected yet. The domain catalogs three options:

| ID | Model | Recognition moment |
|----|-------|--------------------|
| CR-A | Application | Eligible use posted with owner funding |
| CR-B | Contribution-in | Owner inflow classified and recognized as capital |
| CR-C | Linked trail | Funding trail opened on owner funding; eligible use consumes the trail and recognizes capital once |

**Discussion proposal, not approval:** CR-C.

Until Q-22 is answered:

1. Do not auto-recognize capital on joint-account mortgage payments.
2. Do not auto-recognize capital on transfers into the joint account.
3. Persist FundingTrail as a proposed schema concept so CR-C remains implementable.
4. Keep cash posting independent from capital recognition (ADR-0003).

## Consequences

- Capital contribution and mortgage features stay blocked for automatic recognition
- Approved initial eligible capital remains unposted to journal equity until remaining Q-02 completion and the chosen timing model
- Eligibility of the listed initial concepts is already approved and must not be reopened as pending
- Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any initial-capital recognition entry. Eligibility does not imply accounting recognition. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition entry. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: supporting documents must meet the approved acceptance criteria; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: those rules also apply to later, non-initial capital contributions; later contributions keep their own classification and real date. Approved Q-02.P7: the lifecycle of capital concepts must have an explicit, justified, and audited transition graph; candidate transitions are not approved by that principle; no transition may generate a journal entry merely because the concept reaches `APPROVED`; `POSTED` requires the corresponding recognition entry. Approved T-00: a newly created capital concept is born in `DRAFT` and creation does not generate a journal entry. Approved T-59: mere passage of time does not generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Q-02 remains open. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not choose CR-A, CR-B, or CR-C, and do not mean the currently identified initial amounts are already posted
- Double-counting is treated as a domain defect, not a reporting footnote

## Alternatives considered

- Recognize capital on every joint principal payment 50/50: rejected by product rules
- Recognize capital only from personal accounts: rejected as too narrow while the joint account is the household cash pool
- Choose CR-A now because principal is the approved eligible event: deferred; without a trail, attribution can lack cash evidence
