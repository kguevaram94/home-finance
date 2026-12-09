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

## Feature map

| Folder | Status | Notes |
|--------|--------|-------|
| [01-authentication](01-authentication/) | draft / blocked | Depends on Q-13–Q-15, ADR-0005 |
| [02-owners-and-property](02-owners-and-property/) | draft | Seed property and owner master data |
| [03-bank-accounts-and-ledger](03-bank-accounts-and-ledger/) | draft | Core journal; depends on ADR-0003 |
| [04-bank-import](04-bank-import/) | draft / blocked | Needs bank format (Q-05) |
| [05-reconciliation](05-reconciliation/) | draft | Depends on import + ledger |
| [06-expense-allocation](06-expense-allocation/) | draft | 50/50 defaults known; rounding TBD |
| [07-mortgage](07-mortgage/) | draft / blocked | Needs schedule details (Q-09) |
| [08-extraordinary-repayments](08-extraordinary-repayments/) | draft | Depends on mortgage + capital rules |
| [09-capital-contributions](09-capital-contributions/) | draft / blocked | Documentary recognition (Q-02, Q-03) |
| [10-equalization](10-equalization/) | draft / blocked | Mechanism not approved (Q-01) |
| [11-documents](11-documents/) | draft | Storage policy TBD (Q-17) |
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
