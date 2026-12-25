# Transaction Lifecycle

Status: **proposed**

---

## 1. Purpose

Define how a bank movement becomes classified, posted to the journal, reconciled, and optionally corrected, while keeping cash, expenses, principal, interest, capital, ownership, and equalization distinct.

---

## 2. States

```text
imported / draft
      │
      ▼
classified          (splits exist; funding may still be unattributed)
      │
      ▼
posted              (cash / expense / liability journal written)
      │
      ├──► capital_pending     (eligible treatment awaiting funding or recognition)
      │         │
      │         ▼
      │    capital_recognized  (CapitalContribution recognized; capital journal written)
      │
      ▼
reconciled          (confirmed against bank evidence)
      │
      ├──► reversed            (via reversing transaction/journal)
      └──► correction_posted   (adjusting entry linked to original)
```

| State | Meaning | Mutable? |
|-------|---------|----------|
| `draft` | Manual entry not yet complete | Yes |
| `imported` | Created from BankImport; not yet classified | Classification fields only |
| `classified` | Splits define economic meaning; funding may still be open | Until post/reconcile lock |
| `posted` | Balanced cash/expense/liability journal lines exist | No destructive edit |
| `capital_pending` | Posted movement whose capital effect is not yet recognized | Funding/recognition still explicit actions |
| `capital_recognized` | Eligible capital posted for the linked contribution | Reverse recognition to undo |
| `reconciled` | Matched to bank statement / confirmed | Never delete; reverse/correct only |
| `reversed` | Neutralized by a reversing posting | Terminal for original economic effect |

**Proposed lock:** once `reconciled`, amount, account, and classification are locked except through reversal/correction flows. Cash posting may occur with unattributed principal so bank reconciliation is not blocked by an open capital decision. Capital recognition remains a separate gated step.

Whether `posted` alone locks classification, or only `reconciled`, is confirmed in the ledger feature spec. The proposed default is the table above.

---

## 3. Lifecycle steps

### 3.1 Capture

Sources:

1. **BankImport** — statement rows become Transactions in `imported` state.
2. **Manual entry** — user creates a `draft` Transaction on a BankAccount.

Invariants at capture:

- Amount is Decimal EUR with scale 2.
- BankAccount is set.
- Booking date is set.
- No expense, principal, capital, ownership, or equalization effect is implied.

### 3.2 Classify

User (or assisted rules) creates TransactionSplits:

- Splits sum to the transaction amount.
- Each split has a treatment type.
- Expense splits, including mortgage interest, reference ExpenseCategory.
- Mortgage payments separate interest and principal, plus fees if present.
- Funding mode defaults to `unattributed` unless explicitly set (CA-1).

A transaction that may affect eligible capital cannot be capital-recognized without explicit `fundingMode` and, when required, `fundingOwnerId`.

### 3.3 Attribute funding (when required)

Required before capital recognition when treatment is:

- Mortgage principal with claimed capital eligibility
- Extraordinary principal repayment with claimed capital eligibility
- Explicit capital contribution
- Any other eligible-capital treatment

Not required for capital when:

- Pure household expense
- Mortgage interest
- Internal transfer

See [capital-attribution.md](capital-attribution.md).

### 3.4 Post cash and classification

Posting creates balanced journal lines inside a database transaction:

- Bank cash account moves.
- Expense and/or liability accounts move as classified.
- AllocationApplication rows record owner expense shares for expense splits.
- Capital accounts remain unchanged unless a recognition event is also authorized.

### 3.5 Recognize capital (separate)

When recognition rules and the chosen CR model allow. For initial-capital concepts, approved Q-02.P1 also requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before recognition. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition journal entry; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Approved Q-02.P4: recognition posts one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: supporting documents must meet the approved acceptance criteria, and documentary acceptance does not replace express approval by both owners or automatically generate a recognition entry. Approved Q-02.P6: later, non-initial capital contributions are also subject to Q-02.P1 through Q-02.P5; later contributions keep their own classification and real date; approval of a later contribution does not automatically generate a recognition entry. Approved Q-02.P7: status changes must follow an explicit, justified, and audited transition graph; candidate transitions are not approved by that principle; no transition may generate a journal entry merely because the concept reaches `APPROVED`; `POSTED` requires the corresponding recognition entry. Approved T-00: a newly created capital concept is born in `DRAFT` and creation does not generate a journal entry. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`; mere passage of time does not change status or generate a journal entry. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md:

- Create or update CapitalContribution to `recognized`. Approved Q-02.P2: for initial-capital concepts, `APPROVED` does not itself complete this step; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept cannot complete this step. Approved Q-02.P4: `POSTED` is reached only when that concept's corresponding recognition entry exists.
- Post the capital journal entry.
- Append EqualizationEntry.
- Consume FundingTrail remainder when CR-C is approved.

Until Q-22 is answered, implementation must not pick CR-A, CR-B, or CR-C.

### 3.6 Reconcile

Reconciliation confirms the Transaction matches bank reality:

- Marks `reconciled`.
- May link statement references.
- After reconciliation: no delete; corrections via [reversals-and-corrections.md](reversals-and-corrections.md).

Reconciliation confirms cash. It does not by itself recognize capital.

### 3.7 Reverse / correct

If a mistake is found after post/reconcile:

1. Create reversing journal + reversing transaction linkage.
2. Optionally post a new correct transaction.
3. Write AuditLog entries.
4. Reverse CapitalContribution / EqualizationEntry effects if capital was affected.

---

## 4. Split treatments

| Treatment | Bank effect | Expense? | Interest? | Principal? | Capital eligible? | Funding required for capital? |
|-----------|-------------|----------|-----------|------------|-------------------|-------------------------------|
| `expense` | Outflow | Yes | No | No | No | No |
| `mortgage_interest` | Outflow | Yes | Yes | No | No | No |
| `mortgage_principal` | Outflow | No | No | Yes | Only if funded by owner and recognized | Yes, to claim eligibility |
| `extraordinary_principal` | Outflow | No | No | Yes | Only if funded by owner and recognized | Yes |
| `capital_contribution` | Inflow or linked | No | No | No | If recognized and eligible | Yes |
| `owner_transfer_in` | Inflow | No | No | No | No by itself | Owner of transfer recorded |
| `owner_transfer_out` | Outflow | No | No | No | No | Owner recorded |
| `internal_transfer` | Paired accounts | No | No | No | No | N/A |
| `income` | Inflow | No | No | No | No unless later classified as capital | Case-by-case |
| `refund` | Inflow | Reduces expense if so classified | Case-by-case | Case-by-case | No unless original was capital | Case-by-case |
| `uncategorized` | As amount | Unknown | Unknown | Unknown | No | Block posting to capital paths |

---

## 5. Multi-split example (mortgage installment from joint account)

Synthetic structure only. The actual monthly installment amount is unknown until Q-09. Let:

- `I` = interest portion confirmed from bank evidence or an approved schedule
- `P` = principal portion
- Bank debit = `I + P` (+ fees if classified separately)

| Split | Amount | Treatment | Funding | Capital effect |
|-------|--------|-----------|---------|----------------|
| 1 | I | `mortgage_interest` | `joint_pool` | None; expense allocated 50/50 |
| 2 | P | `mortgage_principal` | `unattributed` | Liability decreases; no eligible capital yet |

If later Kevin is recorded as funding the principal and recognition is allowed:

| Split | Amount | Treatment | Funding | Capital effect |
|-------|--------|-----------|---------|----------------|
| 2 | P | `mortgage_principal` | `owner=Kevin` | Kevin eligible capital +P after recognition |

Changing funding after capital recognition requires an auditable correction.

---

## 6. Invariants

1. Sum(active TransactionSplit.amount) = Transaction.amount.
2. Posted transactions have balanced journal lines.
3. Reconciled transactions are never deleted.
4. Transfers do not create artificial income or expense.
5. Classification is explicit; `uncategorized` cannot produce capital recognition.
6. Funding attribution is explicit; a joint payment is not an automatic capital split.
7. Reconciliation of cash does not imply capital recognition.
8. Ownership is unchanged by transaction posting.
