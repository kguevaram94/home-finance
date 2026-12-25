# ADR-0010: Capital recognition timing and funding trail

- Status: **accepted**
- Date: 2026-12-21
- Accepted: **2026-12-25** (approved default under [Kevin delegation](../../decisions/2026-12-25-mvp-defaults-delegation.md); closes **Q-22**)
- Related: Q-07, Q-22, Q-23, CA-2, CA-3
- Related domain: [specs/01-domain/capital-attribution.md](../../../specs/01-domain/capital-attribution.md)
- Related ADRs: ADR-0003, ADR-0006

## Context

Owner money often reaches an eligible use in two bank events: a transfer into the joint account, then a mortgage principal payment. If both events recognize capital, the same euro is counted twice. If neither event records funding, equalization cannot progress even when an owner actually paid.

Product rules require explicit funding, no artificial income on transfers, and EQ-8 attribution of amortized principal separate from cash inference.

## Decision

**CR-C (Linked funding trail)** is the approved capital recognition timing model.

| Step | Behavior |
|------|----------|
| Owner funds joint account | Classify as `owner_transfer_in`; open or increase **`FundingTrail`** for that owner. Cash increases; **recognized capital unchanged**. |
| Eligible use (principal, extraordinary repayment, approved capital concept) | Split with `fundingMode = owner`, link to trail; **consume** trail up to amount; recognize capital **once** at consumption/posting per Q-02. |
| Exceptions | Documented and **dual-approved** per Q-02.P1/P6 when trail balance insufficient. |

CR-A and CR-B are rejected for MVP because they allow double-counting or weak cash evidence without trail linkage.

### Implementation rules

1. Do **not** auto-recognize capital on joint-account mortgage payments (CA-2).
2. Do **not** auto-recognize capital on transfers into the joint account.
3. Persist `FundingTrail` and `fundingTrailId` on consuming splits (ADR-0006).
4. Keep cash posting independent from capital recognition (ADR-0003).
5. Two owners funding one principal payment → **two splits**, one funding owner each (Q-23).

## Consequences

- FundingTrail service is required in MVP (PR-T3).
- Equalization gap `G` changes only on **posted** recognized capital, including extraordinary repayments.
- Approved initial eligible capital remains individually postable via Q-02 (transition graph T-01–T-58 approved 2026-12-25); eligibility (Q-03) is unchanged.
- Double-counting is a domain defect, not a reporting footnote.

## Alternatives considered

- **CR-A (application only):** deferred; attribution without trail risks missing cash evidence.
- **CR-B (contribution-in):** rejected; principal payment can duplicate inflow recognition without strict trail rules.
- **50/50 capital on joint principal:** rejected by product rules.