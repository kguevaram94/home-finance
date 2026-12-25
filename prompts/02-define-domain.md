
# Financial Domain Specification

Act as a senior financial software architect.

Analyze the Home Finance project documentation.

Your task is to define the complete financial domain model.

Do not implement code yet.

## Required domain concepts

- Property
- Owner
- BankAccount
- Transaction
- TransactionSplit
- ExpenseCategory
- AllocationRule
- Mortgage
- MortgageInstallment
- MortgageAmortization
- CapitalContribution
- EqualizationEntry
- Document
- BankImport
- AuditLog

## Required analysis

1. Define the responsibility of each entity.
2. Identify relationships.
3. Define transaction lifecycles.
4. Define monetary precision and rounding.
5. Define the accounting journal.
6. Define historical data handling.
7. Define capital attribution.
8. Define equalization calculations.
9. Define mortgage calculations.
10. Define reversal and correction mechanisms.

## Critical requirement

The bank account is not the same as an owner's
individual financial contribution.

A transaction paid from a joint account must not automatically
be attributed 50/50 as capital.

Funding attribution must be explicitly modeled.

## Equalization

The system must support the approved initial difference of 8293 EUR from approved initial eligible capital (Kevin 26407 EUR, Beatriz 34700 EUR). Every listed concept is eligible. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved. Remaining Q-02 posting remains pending. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean these amounts are already posted.

The approved MVP equalization policy is a monthly net capital difference of 200 EUR in favor of Kevin.
EQ-8 is approved: D_applied = min(D_target, P, remaining balance);
Kevin (P + D_applied) / 2, Beatriz (P − D_applied) / 2.
Interest is excluded. Q-11 is resolved and closed documentarily: Q-11.P1 through Q-11.P10 are approved, including HALF-UP as the general rounding mode. Closing Q-11 does not resolve Q-02, funding, or Q-09. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02.

Request clarification where remaining rules are ambiguous.

## Output

Update:
- specs/01-domain/
- specs/03-architecture/database-schema.md
- relevant ADR documents.

Include examples and edge cases.

Do not generate Prisma schema or application code yet.
Wait for approval.
