# ADR-0006: Explicit funding attribution

- Status: **proposed**
- Date: 2026-12-21
- Related open questions: Q-07, CA-1, CA-2, CA-3, Q-22, Q-23
- Related domain: [specs/01-domain/capital-attribution.md](../../../specs/01-domain/capital-attribution.md)

## Context

The joint bank account is a shared cash pool. Treating every joint outflow as 50/50 (or any automatic) capital attribution would corrupt equalization and misrepresent individual contributions.

Product rules require:

- Bank balance ≠ individual financial contribution
- Funding attribution must be explicit
- Eligible capital includes owner-funded mortgage principal and extraordinary principal repayments only when actually funded by an owner
- Expense allocation is not capital attribution
- Legal ownership is unspecified and must not be inferred from funding or capital

## Decision

1. Model funding on `TransactionSplit` with:
   - `fundingMode`: `unattributed` | `joint_pool` | `owner` | `external`
   - `fundingOwnerId`: required iff `fundingMode = owner`
   - optional `fundingTrailId` when a trail is consumed
2. Never infer `fundingMode = owner` solely because the paying `BankAccount` is joint.
3. Never auto-split capital 50/50 from joint payments.
4. Expense `AllocationRule` percentages allocate **expense responsibility**, not capital and not ownership.
5. Capital recognition for principal requires eligible treatment **and** explicit funding **and** the approved recognition rules. The approved monthly equalization formula attributes amortized capital; it does not infer the funder from a joint-account payment.
6. `joint_pool` principal payments reduce mortgage liability without creating eligible capital.
7. One split has at most one funding owner. Divided funding uses multiple splits.
8. Cash posting may complete with unattributed principal. Capital recognition is a later gated event.

### Defaults pending clarification

- Default mode for new joint outflows: proposed `unattributed` until confirmed (CA-1).
- Whether owner-funded installment principal auto-recognizes as `CapitalContribution` (CA-2).
- How to link personal→joint transfers to later principal payments to avoid double counting (Q-07 / CA-3 / Q-23).
- Capital recognition timing model CR-A / CR-B / CR-C (Q-22). Discussion proposal: CR-C linked trail. Not approved.

## Consequences

- Classification UX must collect funding for capital-affecting splits
- Reports can show mortgage paydown separately from capital progress
- Equalization remains meaningful
- Reconciliation of bank cash can proceed while capital attribution is still pending

## Alternatives considered

- Infer funding from which owner logged in: rejected (not evidence of funding)
- Always attribute joint payments 50/50 to capital: rejected by product rules
- Only allow capital from personal accounts: overly strict for MVP; joint + explicit attribution is required
