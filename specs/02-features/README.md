# Feature Specifications

Each folder holds the Spec-Driven artifacts for one feature.

## Convention

| File | When |
|------|------|
| `README.md` | Always — purpose, status, blockers |
| `spec.md` | Before implementation — approved requirements |
| `plan.md` | After spec approval — technical approach |
| `tasks.md` | After plan approval — implementation checklist |

Do not create application code for a feature while its `spec.md` is `draft` or `blocked`.

Feature specs must align with the domain model in [specs/01-domain/](../01-domain/) and must not invent answers to [docs/open-questions.md](../../docs/open-questions.md). The domain model is **proposed** until approved.

## Feature map

| Folder | Status | Notes |
|--------|--------|-------|
| [01-authentication](01-authentication/) | draft / blocked | Depends on Q-13–Q-15, ADR-0005 |
| [02-owners-and-property](02-owners-and-property/) | draft | Seed property and owner master data |
| [03-bank-accounts-and-ledger](03-bank-accounts-and-ledger/) | draft | Core journal; depends on ADR-0003 |
| [04-bank-import](04-bank-import/) | draft / blocked | Needs bank format (Q-05) |
| [05-reconciliation](05-reconciliation/) | draft | Depends on import + ledger |
| [06-expense-allocation](06-expense-allocation/) | draft | 50/50 defaults known; Q-11.P9 50/50 residuals approved; Q-11.P10 HALF-UP approved; Q-11 closed documentarily |
| [07-mortgage](07-mortgage/) | draft / blocked | Needs schedule details (Q-09); Q-11.P9 50/50 residuals and Q-11.P10 HALF-UP approved; Q-11 closed documentarily |
| [08-extraordinary-repayments](08-extraordinary-repayments/) | draft | Depends on mortgage + capital rules |
| [09-capital-contributions](09-capital-contributions/) | draft / blocked | Initial eligibility, Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting still open; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md |
| [10-equalization](10-equalization/) | draft / blocked | 200 EUR monthly difference, EQ-8, and Q-11.P1 through Q-11.P10 approved; Q-11 closed documentarily; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 approved; remaining Q-02 posting and funding still open |
| [11-documents](11-documents/) | draft | Storage policy TBD (Q-17); Q-02.P1 evidence types, Q-02.P2 review statuses, Q-02.P3 withheld-or-refused procedure, Q-02.P4 per-concept recognition entries, Q-02.P5 supporting-document acceptance criteria, Q-02.P6 application of those rules to later contributions, Q-02.P7 principles of the transition graph, T-00 creation, and T-59 permanence recorded; remaining Q-02 application still open |
| [12-reports](12-reports/) | draft | MVP report list TBD (Q-19) |

## Suggested specification order

1. Owners & property  
2. Bank accounts & ledger  
3. Authentication (once identity questions answered)  
4. Expense allocation  
5. Mortgage  
6. Capital contributions  
7. Equalization policy  
8. Bank import & reconciliation  
9. Documents  
10. Reports  
