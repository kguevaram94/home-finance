# ADR-0006: Explicit funding attribution

- Status: **accepted**
- Date: 2026-12-21
- Accepted: **2026-12-25** (CA-1, CA-2, Q-07, Q-23 defaults; see [Kevin delegation](../../decisions/2026-12-25-mvp-defaults-delegation.md))
- Related: Q-07, CA-1, CA-2, CA-3, Q-22, Q-23
- Related domain: [specs/01-domain/capital-attribution.md](../../../specs/01-domain/capital-attribution.md)

## Context

The joint bank account is a shared cash pool. Automatic 50/50 capital attribution would corrupt equalization and misrepresent contributions.

## Decision

1. Model funding on `TransactionSplit` with:
   - `fundingMode`: `unattributed` | `joint_pool` | `owner` | `external`
   - `fundingOwnerId`: required iff `fundingMode = owner`
   - optional `fundingTrailId` when a trail is opened or consumed (CR-C / ADR-0010)
2. **Default** for new joint-account outflows: **`unattributed`** until manual classification (**CA-1**).
3. Never infer `fundingMode = owner` solely because the paying account is joint.
4. Never auto-split capital 50/50 from joint payments.
5. Expense `AllocationRule` percentages allocate expense responsibility, not capital.
6. Capital recognition requires eligible treatment, explicit owner funding, trail consumption (or dual-approved exception), and Q-02 posting rules.
7. **`joint_pool`** principal reduces mortgage liability without eligible capital.
8. One split → at most one funding owner; divided funding uses multiple splits.
9. **CA-2:** Owner-funded installment principal may create a **`DRAFT`** capital concept only; **no automatic `POSTED`** on installment post.
10. Personal→joint transfers link to later principal via **`FundingTrail`** (**Q-07 / Q-23 / CA-3**).

## Consequences

- Classification UX must collect funding for capital-affecting splits.
- Reconciliation can complete while attribution is pending (`unattributed`).
- Reports separate mortgage paydown from recognized capital progress.

## Alternatives considered

- Infer funding from login user: rejected.
- Always 50/50 capital from joint: rejected.
- Personal accounts only: rejected for MVP joint-cash reality.