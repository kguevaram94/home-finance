# Logical Database Schema

Status: **proposed**  
Source: [specs/01-domain/](../01-domain/)  
Not Prisma DDL. Do not generate migrations until this document and the domain model are approved.

Revision: 2026-12-21. Adds FundingTrail, AllocationApplication, capital-recognition gating, nullable legal shares, approved initial eligible capital, the approved monthly net-difference policy type, EQ-8 applied-differential limits, and approved Q-11.P4 period-traceability fields. Records approved Q-11.P5 as a domain last-cent inversion rule, approved Q-11.P6 as a domain alternating residual-cent assignment rule, approved Q-11.P7 as a domain equally close cent-pair tie rule, approved Q-11.P8 as a domain treatment of pending 0.01 EUR differentials, approved Q-11.P9 as domain residuals in 50/50 splits, and approved Q-11.P10 as HALF-UP, the general rounding mode. Records approved Q-02.P1 as the documentary-evidence and dual-approval procedure for initial-capital recognition. Records approved Q-02.P2 as the review-status catalog for initial-capital concepts. Records approved Q-02.P3 as the procedure when approval is withheld or refused. Records approved Q-02.P4 as one recognition journal entry per initial-capital concept. Records approved Q-02.P5 as the acceptance criteria for supporting documents of initial-capital payments. Records approved Q-02.P6 as the application of Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions. Records approved Q-02.P7 as the principles of the transition graph. Those rules do not add schema fields in this revision. Does not invent mortgage installment amounts or ownership percentages. This remains logical documentation, not Prisma DDL. Approved Q-11.P4 through Q-11.P10, approved Q-02.P1, approved Q-02.P2, approved Q-02.P3, approved Q-02.P4, approved Q-02.P5, approved Q-02.P6, and approved Q-02.P7 do not authorize Prisma models or migrations. Q-11 is resolved and closed documentarily. Q-02 remains open.

## Conventions

| Convention | Value |
|------------|-------|
| Primary keys | UUID |
| Timestamps | `createdAt`, `updatedAt` on mutable tables; append-only tables may omit `updatedAt` |
| Money | `DECIMAL` / numeric Decimal, scale 2, currency EUR. Approved Q-11.P3: official accounting records exclusively whole-cent amounts. Approved Q-11.P10: HALF-UP converts Decimal results to those whole-cent amounts |
| Rates | Decimal with scale sufficient for contractual rates |
| Percentages | Decimal (50.00 means 50%) |
| Soft delete | Not used for reconciled financial rows; use void/reversal flags |
| Foreign keys | Explicit |
| Financial writes | Application-level DB transactions |

---

## Entity-relationship overview

```text
Property ─┬─< PropertyOwner >─── Owner
          ├─< BankAccount ─┬─< BankImport ─< BankImportRow
          │                └─< Transaction ─< TransactionSplit ─< AllocationApplication
          ├─< ExpenseCategory
          ├─< AllocationRule
          ├─< Mortgage ─┬─< MortgageAmortization
          │             └─< MortgageInstallment
          ├─< CapitalContribution
          ├─< FundingTrail
          ├─< EqualizationPolicy
          ├─< EqualizationEntry
          ├─< Document ─< DocumentLink
          ├─< LedgerAccount
          ├─< JournalEntry ─< JournalLine
          └─< AuditLog
```

---

## Tables

### property

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| name | text | |
| purchasePrice | decimal(18,2) | Declared 280000.00 |
| valuation | decimal(18,2) | Declared 315000.00; formula use TBD |
| purchaseDate | date | nullable until known |
| createdAt / updatedAt | timestamptz | |

### owner

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| displayName | text | Beatriz; login identity TBD (Q-13) |
| code | text unique | e.g. `kevin`, `partner` |
| userId | UUID nullable | Auth identity link when ADR-0005 decided |
| createdAt / updatedAt | timestamptz | |

### property_owner

| Column | Type | Notes |
|--------|------|-------|
| propertyId | UUID FK | |
| ownerId | UUID FK | |
| legalSharePercent | decimal(5,2) nullable | **Do not invent**; Q-04. Null = unspecified |
| legalShareEffectiveFrom | date nullable | |
| PK | (propertyId, ownerId) | |

### bank_account

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| name | text | e.g. Joint household |
| ibanFingerprint | text nullable | Fingerprint/hash; do not log full IBAN unnecessarily |
| currency | char(3) | `EUR` |
| accountKind | enum | `joint` \| `personal` \| `other` (personal TBD Q-06) |
| ownerId | UUID FK nullable | Set if personal |
| createdAt / updatedAt | timestamptz | |

No authoritative `balance` column. Optional cached balance must be rebuildable from the journal.

### bank_import

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| bankAccountId | UUID FK | |
| format | text | CSV dialect key (Q-05) |
| fingerprint | text | Duplicate detection (Q-08) |
| importedAt | timestamptz | |
| importedByOwnerId | UUID FK | |
| status | enum | `pending` \| `completed` \| `failed` \| `partial` |
| documentId | UUID FK nullable | Stored file |
| createdAt / updatedAt | timestamptz | |

Unique suggested: `(bankAccountId, fingerprint)`.

### bank_import_row

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| bankImportId | UUID FK | |
| rowIndex | int | |
| rawPayload | jsonb | Structure only in git samples; real exports never committed |
| transactionId | UUID FK nullable | Created movement |
| duplicateOfRowId | UUID FK nullable | |
| status | enum | `created` \| `duplicate` \| `skipped` \| `error` |

### transaction

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| bankAccountId | UUID FK | |
| bankImportId | UUID FK nullable | |
| bookingDate | date | |
| valueDate | date nullable | |
| direction | enum | `debit` \| `credit` |
| amount | decimal(18,2) | Always ≥ 0; sign via direction |
| counterparty | text nullable | |
| reference | text nullable | |
| description | text nullable | |
| status | enum | `draft` \| `imported` \| `classified` \| `posted` \| `reconciled` \| `reversed` |
| capitalState | enum | `none` \| `pending` \| `recognized` \| `reversed` |
| reversesTransactionId | UUID FK nullable | |
| mortgageInstallmentId | UUID FK nullable | |
| postedAt | timestamptz nullable | |
| reconciledAt | timestamptz nullable | |
| createdAt / updatedAt | timestamptz | |

Cash status and capital state are separate so reconciliation can complete while capital remains pending.

### transaction_split

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| transactionId | UUID FK | |
| sequence | int | |
| amount | decimal(18,2) | ≥ 0; sum of active splits = transaction.amount |
| treatment | enum | See domain lifecycle treatments |
| expenseCategoryId | UUID FK nullable | Required for expense and mortgage_interest |
| fundingMode | enum | `unattributed` \| `joint_pool` \| `owner` \| `external` |
| fundingOwnerId | UUID FK nullable | Required if fundingMode=`owner` |
| fundingTrailId | UUID FK nullable | Link when a trail is consumed |
| capitalContributionId | UUID FK nullable | Link when capital created |
| notes | text nullable | |
| supersededBySplitId | UUID FK nullable | Correction versioning |
| createdAt / updatedAt | timestamptz | |

**Check constraints (logical):**

- Sum(active splits.amount) = parent.amount
- `fundingMode = owner` ⇒ `fundingOwnerId IS NOT NULL`
- `fundingMode ≠ owner` ⇒ `fundingOwnerId IS NULL`
- Eligible-capital treatments cannot be recognized while `fundingMode` is `unattributed` or `joint_pool`

### allocation_application

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| transactionSplitId | UUID FK | |
| allocationRuleId | UUID FK | Rule that was effective |
| ownerId | UUID FK | |
| shareAmount | decimal(18,2) | |
| supersededByApplicationId | UUID FK nullable | Correction |
| createdAt | timestamptz | |

Invariant: active share amounts for a split sum to the split amount. Approved Q-11.P9: a 50/50 expense residual is assigned with the independent expense sequence starting with Kevin. The stored share amounts remain the historical record of that assignment. Q-11.P9 does not add schema fields in this revision and does not authorize Prisma models or migrations.

### expense_category

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| key | text | `community`, `ibi`, … unique per property |
| name | text | |
| isCapitalEligibleDefault | boolean | false for approved ineligible list |
| createdAt / updatedAt | timestamptz | |

### allocation_rule

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| expenseCategoryId | UUID FK | |
| effectiveFrom | date | |
| effectiveTo | date nullable | Null = open-ended until superseded |
| createdAt / updatedAt | timestamptz | |

Normalized shares:

### allocation_rule_share

| Column | Type | Notes |
|--------|------|-------|
| ruleId | UUID FK | |
| ownerId | UUID FK | |
| sharePercent | decimal(5,2) | Default 50.00 |
| PK | (ruleId, ownerId) | |

**Invariant:** shares for a rule sum to 100.00.  
**Immutability:** do not update percentages of rules that already applied historically; insert new rows.

### mortgage

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| initialPrincipal | decimal(18,2) | 252000.00 |
| annualInterestRate | decimal(8,6) | 0.0205 |
| termMonths | int | 360 |
| startDate | date | 2026-10-16 |
| amortizationMethod | text nullable | pending confirmation (French candidate) |
| paymentDay | int nullable | Q-09 |
| firstInstallmentDate | date nullable | Q-09 |
| monthlyPaymentAmount | decimal(18,2) nullable | **Unknown; do not seed** |
| scheduleVersion | int | Starts at 1 when a schedule is approved |
| status | enum | `active` \| `paid_off` \| `refinanced` |
| createdAt / updatedAt | timestamptz | |

### mortgage_amortization

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| mortgageId | UUID FK | |
| scheduleVersion | int | |
| periodIndex | int | 1..N |
| dueDate | date nullable | Until Q-09 |
| openingPrincipal | decimal(18,2) | |
| interestAmount | decimal(18,2) | |
| principalAmount | decimal(18,2) | |
| paymentAmount | decimal(18,2) | |
| closingPrincipal | decimal(18,2) | |
| isProjection | boolean | true until settled/confirmed |
| createdAt / updatedAt | timestamptz | |

Unique: `(mortgageId, scheduleVersion, periodIndex)`.

Do not insert projection rows until Q-09 is approved and fixtures exist. Q-11 is resolved and closed documentarily. Closing Q-11 does not approve Q-09.

### mortgage_installment

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| mortgageId | UUID FK | |
| amortizationId | UUID FK nullable | |
| periodIndex | int | |
| dueDate | date nullable | |
| expectedAmount | decimal(18,2) nullable | Unknown until Q-09 |
| status | enum | `scheduled` \| `due` \| `paid` \| `partially_paid` \| `skipped` |
| createdAt / updatedAt | timestamptz | |

### funding_trail

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| ownerId | UUID FK | |
| sourceTransactionId | UUID FK nullable | Transfer-in or documented payment |
| originalAmount | decimal(18,2) | |
| remainingAmount | decimal(18,2) | |
| status | enum | `open` \| `consumed` \| `reversed` |
| createdAt / updatedAt | timestamptz | |

Used if CR-C is approved. Remaining amount cannot go negative. Capital recognition cannot exceed remaining amount unless an approved exception is stored with AuditLog.

### capital_contribution

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| ownerId | UUID FK | |
| amount | decimal(18,2) | |
| status | enum | Proposed earlier: `declared` \| `pending_review` \| `recognized` \| `rejected` \| `reversed`. Approved Q-02.P2 domain review statuses for initial-capital concepts: `DRAFT` \| `PENDING_EVIDENCE` \| `PENDING_APPROVAL` \| `PARTIALLY_APPROVED` \| `REJECTED` \| `APPROVED` \| `POSTED` \| `SUPERSEDED`. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry; reprocessing requires a new corrected version. Approved Q-02.P4: `POSTED` is reached only when the corresponding recognition entry for that concept exists. Approved Q-02.P6: the Q-02.P2 catalog also applies to later, non-initial capital contributions. Approved Q-02.P7: status changes must follow an explicit, justified, and audited transition graph. Approved T-00: a newly created capital concept is born in `DRAFT` and creation does not generate a journal entry. Approved T-59: if neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. This revision does not rewrite the proposed enum into Prisma DDL |
| eligible | boolean | Derived from kind + funding; override only with audit |
| contributionKind | enum | `initial_declared` \| `mortgage_principal` \| `extraordinary_principal` \| `explicit_capital` \| `other_approved` |
| concept / line items | text or child rows | Initial capital must remain traceable by owner and concept; do not store totals only. Approved Q-02.P1 also requires payment date, evidence type, document reference when present, declaration when applicable, review status, and identity and date of each approval. Approved Q-02.P2 enumerates the allowed review statuses and requires substituted concepts to retain a reference to the replacing version. Approved Q-02.P3 requires every rejection to record the owner, date, and reason, and requires a new corrected version to keep a reference to the previous concept and its complete history. Approved Q-02.P4 requires each recognition entry to keep traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals, and forbids grouping different concepts into a single recognition entry. Approved Q-02.P5 requires retained document reference, type, amount, date, concept, attributed payer, and review result, and states that documentary acceptance does not replace express approval by both owners or automatically generate a journal entry. Approved Q-02.P6 applies those traceability requirements also to later, non-initial capital contributions, which keep their own classification and real date. Those domain requirements do not add schema fields in this revision and do not authorize Prisma models or migrations |
| recognizedAt | timestamptz nullable | |
| reversesContributionId | UUID FK nullable | |
| fundingTrailId | UUID FK nullable | |
| notes | text nullable | |
| createdAt / updatedAt | timestamptz | |

### equalization_policy

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| policyType | enum | `monthly_net_difference` \| `fixed_monthly` \| `percent_of_principal` \| `manual` \| `target_date` |
| parameters | jsonb | Approved MVP: `{ "monthlyDifference": "200.00", "favoredOwner": "kevin" }`. Applied differential is `min(D_target, P, remainingBalance)`. Remaining balance and pending target are computed each period; do not store `durationMonths = 42` as immutable |
| effectiveFrom | date | |
| effectiveTo | date nullable | |
| status | enum | `draft` \| `active` \| `superseded` |
| createdAt / updatedAt | timestamptz | |

**Q-01 is approved as `monthly_net_difference` 200.00 EUR in favor of Kevin. EQ-8 is approved: `D_applied = min(D_target, P, remainingBalance)`.** Do not activate executable seed policy until remaining Q-02 and funding blockers are resolved. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not lift that gate. Q-11 is resolved and closed documentarily. Closing Q-11 does not lift Q-02 or funding. Do not store a fixed 42-month duration. Persist period assessment figures needed to reproduce `P`, `D_target`, `D_applied`, owner attributions, and any unapplied remainder. Approved Q-11.P4 requires each equalization period to retain `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Recording those domain fields does not itself choose a rounding mode. Approved Q-11.P10 later chooses HALF-UP as the general rounding mode. Recording those fields does not authorize Prisma models or migrations. Approved Q-11.P5 keeps a last cent pending when posting it would invert equalization; a conserved pending cent stays with the remaining equalization balance and is not a new schema field in this revision. Approved Q-11.P6 assigns a residual cent by alternation between Kevin and Beatriz, with Kevin as the first recipient; `residual_recipient` records that assignment and is not a new schema field in this revision. Approved Q-11.P7 resolves equally close whole-cent attribution-pair ties with that same sequence; one residual consumes one turn and is not a new schema field in this revision. Approved Q-11.P8 treats pending 0.01 EUR differentials: a pending cent that can be assigned without inverting equalization is assigned under Q-11.P1 and Q-11.P2–P7; a last cent that would invert equalization stays pending with the remaining equalization balance; a 0.01 EUR balance with no later resolving operation stays open, without artificial adjustments or tolerance closures. Q-11.P8 is not a new schema field in this revision. Approved Q-11.P9 assigns residuals of 50/50 capital and expense splits with independent alternating sequences; those counters are domain requirements and are not new schema fields in this revision. Approved Q-11.P10 chooses HALF-UP as the general rounding mode; historical amounts keep the rounding-policy version with which they were generated. Q-11.P10 is not a new schema field in this revision.

### equalization_entry

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| entryKind | enum | `initial_gap_declared` \| `recognition` \| `eligible_capital_posted` \| `policy_assessment` \| `manual_note` |
| amount | decimal(18,2) nullable | For `policy_assessment`, the applied differential `D_applied` |
| gapAfter | decimal(18,2) nullable | Beatriz − Kevin |
| kevinRecognizedEligible | decimal(18,2) nullable | Snapshot |
| partnerRecognizedEligible | decimal(18,2) nullable | Snapshot |
| provisional | boolean | true for declared-gap snapshots |
| policyId | UUID FK nullable | |
| capitalContributionId | UUID FK nullable | |
| notes | text nullable | `policy_assessment` must retain enough detail to reproduce `P`, `D_target`, `D_applied`, owner attributions, and any unapplied remainder. Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Approved Q-11.P5: a last cent that would invert equalization stays pending with the remaining equalization balance and is not a new schema field in this revision. Approved Q-11.P6: `residual_recipient` records who received an assigned residual under alternating assignment, starting with Kevin. Approved Q-11.P7: an equally close cent-pair tie is resolved with that same sequence, and one residual consumes one turn. Approved Q-11.P8: a pending 0.01 EUR differential is assigned only if that assignment does not invert equalization; otherwise the cent remains pending with the remaining equalization balance, and a 0.01 EUR balance with no later resolving operation stays open without artificial adjustments or tolerance closures. Approved Q-11.P9: residuals of 50/50 capital splits use an independent alternating sequence starting with Kevin; that sequence is independent of the expense sequence and of the Q-11.P6 / Q-11.P7 equalization sequence, and is not a new schema field in this revision. Approved Q-11.P10: HALF-UP is the general rounding mode; stored period amounts keep the rounding-policy version with which they were generated |
| effectiveDate | date | |
| createdAt | timestamptz | Append-oriented |

### document

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| storageKey | text | NAS path key |
| originalFilename | text | |
| mimeType | text | |
| byteSize | bigint | |
| checksum | text | |
| uploadedByOwnerId | UUID FK | |
| uploadedAt | timestamptz | |
| supersededByDocumentId | UUID FK nullable | |
| createdAt / updatedAt | timestamptz | |

### document_link

| Column | Type | Notes |
|--------|------|-------|
| documentId | UUID FK | |
| entityType | text | polymorphic |
| entityId | UUID | |
| PK | (documentId, entityType, entityId) | |

### ledger_account

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| code | text | e.g. `ASSET.BANK.{uuid}` |
| name | text | |
| accountType | enum | `asset` \| `liability` \| `equity` \| `expense` \| `income` \| `control` |
| ownerId | UUID FK nullable | For capital / funding control |
| bankAccountId | UUID FK nullable | |
| mortgageId | UUID FK nullable | |
| expenseCategoryId | UUID FK nullable | |
| createdAt / updatedAt | timestamptz | |

Unique: `(propertyId, code)`.

### journal_entry

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK | |
| entryDate | date | |
| sourceType | enum | `transaction_post` \| `transaction_reversal` \| `capital_recognition` \| `capital_reversal` \| `extraordinary_repayment` \| `opening_balance` \| `manual_adjustment` \| `funding_trail` |
| sourceId | UUID nullable | |
| reversesEntryId | UUID FK nullable | |
| memo | text nullable | |
| postedAt | timestamptz | |
| postedByOwnerId | UUID FK | |
| createdAt | timestamptz | |

### journal_line

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| journalEntryId | UUID FK | |
| ledgerAccountId | UUID FK | |
| debit | decimal(18,2) | ≥ 0 |
| credit | decimal(18,2) | ≥ 0 |
| transactionSplitId | UUID FK nullable | Traceability |
| capitalContributionId | UUID FK nullable | |

**Check:** exactly one of debit/credit > 0 per line.  
**Entry invariant:** sum(debit) = sum(credit).

### audit_log

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| propertyId | UUID FK nullable | |
| actorOwnerId | UUID FK nullable | |
| at | timestamptz | |
| action | text | |
| entityType | text | |
| entityId | UUID | |
| beforeJson | jsonb nullable | |
| afterJson | jsonb nullable | |
| reason | text nullable | Required for corrections |

Append-only; no updates/deletes in application paths.

---

## Seed data expectations (logical, not code)

After approval, seed **configuration** only:

- Property with declared purchase/valuation figures
- Owners Kevin + Beatriz
- PropertyOwner rows with `legalSharePercent = NULL`
- Joint bank account row
- Expense categories + default 50/50 AllocationRules effective from an approved date
- Mortgage terms row with `monthlyPaymentAmount = NULL`
- CapitalContribution rows for approved initial eligible capital 26407.00 / 34700.00, with line-item composition by owner and concept, not journal-recognized until remaining Q-02 completion. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those amounts are already posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. T-00 does not assign `DRAFT` to those already identified initial concepts
- EqualizationEntry `initial_gap_declared` 8293.00, labeled separately from posted recognized capital until remaining Q-02 completion

Do **not** seed:

- Invented bank balances
- Invented monthly installment amounts
- Recognized capital journal equity before remaining Q-02 completion
- An executable active equalization policy before funding / remaining Q-02 are resolved
- A stored equalization duration of 42 months
- Legal ownership percentages
- Amortization projection rows

---

## Indexes (recommended)

- `transaction(bankAccountId, bookingDate)`
- `transaction_split(transactionId)`
- `allocation_rule(expenseCategoryId, effectiveFrom)`
- `allocation_application(transactionSplitId)`
- `journal_line(ledgerAccountId, journalEntryId)`
- `capital_contribution(ownerId, status)`
- `funding_trail(ownerId, status)`
- `bank_import(bankAccountId, fingerprint)` unique
- `audit_log(entityType, entityId, at)`

---

## Explicit non-goals for this document

- Prisma model syntax
- PostgreSQL migration SQL
- RLS policies
- Auth user tables (see ADR-0005)

---

## Approval checklist

- [ ] Domain entities approved
- [ ] Seven-layer separation approved
- [ ] Funding fields on `transaction_split` approved
- [ ] Capital recognition model CR-A/B/C chosen (Q-22)
- [ ] Journal shape approved (ADR-0003)
- [x] Rounding mode chosen (Q-11.P10 HALF-UP). Q-11 is resolved and closed documentarily. This does not authorize amortization seed while Q-09 remains open.
- [ ] Mortgage schedule inputs confirmed (Q-09) before seeding installments
- [ ] Equalization policy type chosen (Q-01 approved: monthly net difference 200.00; EQ-8 approved: applied differential limited by `P` and remaining balance). Funding and remaining Q-02 still block executable activation. Q-11.P4 period traceability, Q-11.P5 last-cent inversion rule, Q-11.P6 alternating residual-cent assignment, Q-11.P7 equally close cent-pair tie resolution, Q-11.P8 treatment of pending 0.01 EUR differentials, Q-11.P9 residuals in 50/50 splits, and Q-11.P10 HALF-UP are approved as domain requirements and do not by themselves authorize schema DDL. Q-11 is resolved and closed documentarily. Closing Q-11 does not lift funding or Q-02. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are domain requirements and do not by themselves authorize schema DDL or posting. Q-02 remains open. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.
- [ ] Q-06 personal accounts decision reflected in `bank_account.accountKind`
- [ ] Q-04 legal shares left null until specified
