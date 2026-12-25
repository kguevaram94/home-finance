# Capital Attribution

Status: **proposed**, with approved initial eligibility recorded on 2026-12-21, EQ-8 approved on 2026-12-21, Q-02.P1 documentary evidence and dual approval of initial capital approved on 2026-12-21, Q-02.P2 catalog of review statuses approved on 2026-12-21, Q-02.P3 procedure when approval is withheld or refused approved on 2026-12-21, Q-02.P4 granularity of recognition journal entries approved on 2026-12-21, Q-02.P5 acceptance criteria for supporting documents approved on 2026-12-21, Q-02.P6 application of those rules to later, non-initial capital contributions, Q-02.P7 principles of the transition graph, T-00 creation of a capital concept, and T-59 permanence in `PENDING_APPROVAL` approved on 2026-12-21, and T-01 through T-58 transition graph approved on 2026-12-25. Q-02 remains open. See [capital-concept-transition-graph.md](capital-concept-transition-graph.md).

---

## 1. Critical requirement

The bank account is not the same as an owner's individual financial contribution.

A transaction paid from a joint account must not automatically be attributed 50/50 as capital.

Funding attribution must be explicitly modeled.

This document defines how funding and capital recognition work, and how they stay separate from expenses, principal outstanding, ownership, and equalization.

---

## 2. Distinct concepts

| Concept | Question answered | Typical entity |
|---------|-------------------|----------------|
| **Cash movement** | What money left or entered which bank account? | Transaction on BankAccount |
| **Economic classification** | Was it expense, interest, principal, transfer, income, capital? | TransactionSplit |
| **Funding attribution** | Whose money funded this split? | `fundingMode` + optional Owner + optional FundingTrail |
| **Capital recognition** | Does this count as recognized eligible capital? | CapitalContribution + journal equity |
| **Expense allocation** | Who bears this cost for reporting? | AllocationRule + AllocationApplication |
| **Ownership** | What legal title share exists? | PropertyOwner.legalSharePercent (unspecified) |
| **Equalization** | How far are recognized eligible capitals from equality? | Derived gap |

```text
Bank cash ──classify──► Split treatment ──fund──► Funding owner / trail
                              │
                              ├──allocate──► Expense shares (expenses only)
                              └──recognize──► Eligible capital (optional, rules-gated)
```

---

## 3. Funding model

### 3.1 Funding modes

| Mode | Meaning | Capital eligibility |
|------|---------|---------------------|
| `unattributed` | Funding owner not yet declared | Cannot recognize eligible capital |
| `joint_pool` | Paid from shared cash without claiming personal capital credit | No eligible capital from this payment |
| `owner` | Named owner funded this amount | Eligible only if treatment is an eligible type and contribution is recognized |
| `external` | Third party / other | Not owner capital unless later reclassified with approval |

### 3.2 Explicitness rules

1. Proposed default for new joint-account outflows: `unattributed` until the user confirms (CA-1).
2. The system never auto-sets owner funding to both owners at 50% because the account is joint.
3. If principal `P` is funded by two owners, use two splits. One split has one funding owner.
4. Login identity is not evidence of funding.
5. “Kevin usually pays” is not evidence of funding.

Example — principal `P = 100.00` funded 60.00 Kevin / 40.00 Beatriz (synthetic amounts):

| Split | Amount | Treatment | Funding |
|-------|--------|-----------|---------|
| A | 60.00 | `mortgage_principal` | Kevin |
| B | 40.00 | `mortgage_principal` | Beatriz |

---

## 4. Eligible vs ineligible

### Eligible (approved)

- Mortgage principal **actually funded by an owner**
- Extraordinary mortgage principal repayments **funded by an owner**
- Other capital contributions **explicitly approved for inclusion**
- Every listed initial-contribution concept (Kevin 26407.00; Beatriz 34700.00), approved as eligible initial capital on 2026-12-21

### Ineligible (approved) for ordinary ongoing amounts

- Mortgage interest
- Taxes (including IBI)
- Community fees
- Utilities
- Insurance
- Ordinary maintenance

The initial-schedule approval of ITP, first-year insurance, tasación, broker, agency, and notary/registry amounts is limited to those listed acquisition concepts. It does not make later ordinary taxes, insurance, or similar expenses eligible capital.

### Approved initial eligible capital; posting still gated

- Initial contributions (Kevin 26407.00, Beatriz 34700.00) are approved eligible capital, traced by owner and concept. Journal recognition posting remains gated on remaining Q-02 completion. Approved Q-02.P1: eligibility does not imply accounting recognition; every initial-capital concept requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any recognition entry. A declaration without documentary evidence must never be presented as documentary evidence. The currently identified amounts are not yet posted. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition entry; `POSTED` is reached only when the corresponding recognition entry has been generated. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; different concepts are not grouped into a single recognition entry. Approved Q-02.P5: the supporting-document catalog is expanded and acceptance criteria are recorded; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: the rules of Q-02.P1 through Q-02.P5 also apply to later, non-initial capital contributions; later contributions keep their own classification and are never recorded as initial capital; each later contribution keeps its real date; extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Do not reclassify any listed concept as pending eligibility. No currently identified initial concept that has not yet been reviewed is assigned a review status.

Eligibility is derived. A user cannot mark mortgage interest as eligible capital.

---

## 5. CapitalContribution lifecycle

Earlier proposed general lifecycle, retained as analysis and not the approved Q-02.P2 review-status catalog:

```text
declared → pending_review → recognized → (optional) reversed
                 ↘ rejected
```

| Transition | Requires |
|------------|----------|
| declared → pending_review | Review opened. Approved Q-02.P1: a concept may proceed with documentary evidence, or with an identified exceptional declaration when no supporting document exists. A declaration must never be presented as documentary evidence |
| pending_review → recognized | Remaining Q-02 acceptance criteria; approved Q-02.P1 evidence or declaration plus express approval by Kevin and Beatriz; approved Q-02.P5 supporting-document acceptance criteria; journal capital posting; EqualizationEntry. No recognition entry before both approvals. Approved Q-02.P2: dual approval does not automatically generate that journal posting; `APPROVED` and `POSTED` are distinct. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not replace both owners’ express approval and does not automatically generate that journal posting. Approved Q-02.P6: later, non-initial capital contributions are also subject to Q-02.P1 through Q-02.P5; later contributions keep their own classification and real date |
| * → rejected | Reason in AuditLog |
| recognized → reversed | Reversal journal + EqualizationEntry; never silent delete |

Sources of CapitalContribution:

1. Opening/initial confirmed amounts
2. Explicit capital contribution transactions
3. Owner-funded mortgage principal
4. Owner-funded extraordinary repayments

**CA-2 remains open:** owner-funded installment principal may auto-create a contribution draft, or may require a manual recognition step. Initial acquisition contributions remain gated on remaining Q-02 posting in all cases. Approved Q-02.P1 is recorded for initial-capital concepts. Approved Q-02.P6 applies Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions and does not decide CA-2. Amounts, composition, and eligibility are already approved.

Approved Q-02.P2 catalog of review statuses for initial-capital concepts:

| Status | Meaning |
|--------|---------|
| `DRAFT` | Concept still incomplete |
| `PENDING_EVIDENCE` | Documentation or declaration missing |
| `PENDING_APPROVAL` | Evidence available, approvals missing |
| `PARTIALLY_APPROVED` | One owner has approved and the other has not yet |
| `REJECTED` | Some owner has rejected the concept |
| `APPROVED` | Both owners have approved and recognition requirements are met |
| `POSTED` | The accounting recognition entry has been generated |
| `SUPERSEDED` | Concept replaced by a corrected version, preserving history |

`APPROVED` and `POSTED` are distinct. Approval by both owners does not automatically generate an accounting journal entry. `POSTED` is reached only when the corresponding recognition entry has been generated. Later corrections preserve history. Previous approvals, declarations, evidence, and decisions are never silently overwritten. Substituted concepts keep their traceability and a reference to the replacing version. The earlier proposed names `declared`, `pending_review`, `recognized`, and `reversed` are not the approved Q-02.P2 catalog. Q-02.P2 remains recorded for initial-capital concepts. Approved Q-02.P6 applies this catalog and these rules also to later, non-initial capital contributions, without modifying Q-02.P2. Q-02.P2 does not assign any currently identified initial concept to a review status, and it does not mean those amounts are already posted.

Approved Q-02.P3 procedure when approval is withheld or refused:

1. If neither owner has yet approved the concept and no partial approval exists, the concept remains in `PENDING_APPROVAL`.
2. When one owner approves and the other has not yet pronounced, the concept moves to `PARTIALLY_APPROVED`.
3. If either owner rejects the concept, it moves to `REJECTED`.
4. Every rejection must record the owner who performs it, the date, and the reason.
5. A concept in `REJECTED` is blocked from accounting recognition. It cannot generate any journal entry.
6. To reprocess a rejected concept, a new corrected version must be created.
7. The new version must keep a reference to the previous concept and its complete history.
8. The new version must again undergo the Q-02.P1 and Q-02.P2 procedure, including the express approval of both owners.
9. Approvals, rejections, declarations, and evidence of previous versions are never overwritten and are never automatically transferred to the new version.

Q-02.P3 does not modify Q-02.P1 or Q-02.P2. It does not assign a review status to any currently identified initial concept that has not yet been reviewed, and it does not mean those amounts are already posted.

Approved Q-02.P4 granularity of recognition journal entries:

1. Each initial-capital concept that satisfies Q-02.P1, Q-02.P2, and Q-02.P3 and obtains the express approval of both owners may generate its own recognition journal entry.
2. Each recognition entry must keep traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals.
3. Different initial-capital concepts are not grouped into a single recognition journal entry.
4. Correction or substitution of one concept does not silently modify other concepts or their recognition entries.
5. The history of corrections and the relationships between versions is preserved according to the already approved historical-immutability decisions.
6. Approval of a concept does not automatically generate a recognition entry. `APPROVED` and `POSTED` remain distinct states.
7. `POSTED` is reached only when the corresponding recognition entry exists.

Q-02.P4 does not modify Q-02.P1, Q-02.P2, or Q-02.P3. It does not assign a review status to any currently identified initial concept that has not yet been reviewed, and it does not mean those amounts are already posted. Q-02.P4 remains recorded for initial-capital concepts. Approved Q-02.P6 keeps this one-entry-per-concept granularity also for later, non-initial capital contributions, without modifying Q-02.P4.

Approved Q-02.P5 acceptance criteria for supporting documents:

1. The catalog of documents that may be used to prove payments of initial-capital concepts is expanded.
2. In addition to the documents already contemplated in Q-02.P1, possible evidence includes bank statements in which the charge is clearly identified, card-payment receipts, certificates issued by the payment beneficiary, signed contracts and documents that together with the corresponding documentation allow verification that the payment was made, and other verifiable documents that allow identification of the amount, date, concept, and payer.
3. The document must allow reasonable verification that the payment was made, and identification of the amount, date, concept, and payer or owner to whom it is attributed.
4. A document that only proves a payment obligation does not by itself prove that the payment was made.
5. Incomplete, ambiguous, or contradictory documents require additional review.
6. Documents not expressly listed may be accepted through review and approval by both owners.
7. A screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically considered sufficient documentary evidence.
8. When no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence.
9. Traceability retains the document reference, type, amount, date, concept, attributed payer, and review result.
10. Documentary acceptance does not replace the express approval of both owners and does not automatically generate an accounting journal entry.

Q-02.P5 does not modify Q-02.P1, Q-02.P2, Q-02.P3, or Q-02.P4. It does not assign a review status to any currently identified initial concept that has not yet been reviewed, and it does not mean those amounts are already posted. Q-02.P5 remains recorded for initial-capital payments. Approved Q-02.P6 applies these document-acceptance criteria also to later, non-initial capital contributions, without modifying Q-02.P5.

Approved Q-02.P6 application of Q-02.P1 through Q-02.P5 to later, non-initial capital contributions:

1. Later contributions are subject to the documentary criteria and the exceptional declaration procedure of Q-02.P1 and Q-02.P5.
2. The review-status catalog and rules of Q-02.P2 apply.
3. The withheld-or-refused procedure of Q-02.P3 applies, including the requirement of a new corrected version when a rejection exists.
4. Recognition keeps the Q-02.P4 granularity: one recognition journal entry per later-contribution concept.
5. Later contributions keep their own classification and are never recorded as initial capital.
6. Each later contribution keeps its real date, without adapting it to earlier periods.
7. Traceability, evidence, approvals, and versions of each later contribution are retained. Historical records are not modified retroactively.
8. Extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts.
9. Approval of a later contribution does not automatically generate a recognition journal entry. `APPROVED` and `POSTED` remain distinct.

Q-02.P6 does not modify the content or meaning of Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, or Q-02.P5. It expands their scope of application to later capital contributions. It does not assign a review status to any currently identified initial concept that has not yet been reviewed, and it does not mean those amounts, or any later contribution, are already posted. Q-02.P6 does not decide CA-2, Q-22, Q-23, EQ-5, or EQ-6.

Approved Q-02.P7 principles of the transition graph:

1. The lifecycle of capital concepts must have an explicit transition graph among the Q-02.P2 states: `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, and `SUPERSEDED`.
2. Every transition must be defined, justified, and audited.
3. Each transition must document origin state, destination state, necessary conditions, the action that causes the transition, the authorized actor, required evidence and approvals, effects on history and versions, and effects on accounting recognition.
4. Implicit or automatic transitions that bypass the approved rules are not allowed.
5. No transition may generate a journal entry merely because the concept reaches `APPROVED`.
6. `POSTED` requires the existence of the corresponding recognition entry.
7. The Q-02.P3 rejection and corrected-new-version rules remain in force.
8. Historical immutability remains in force. Previous approvals, evidence, and decisions are not overwritten.

Q-02.P7 does not modify Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, or Q-02.P6. It does not modify the approved Q-11 decisions. **T-01 through T-58** were approved on **2026-12-25** (twelve allowed transitions, forty-four prohibited, lifecycle rules T-57 and T-58). The complete graph with eight Q-02.P7 fields per allowed transition is in [capital-concept-transition-graph.md](capital-concept-transition-graph.md); the summary table is in [decision-workshop.md](decision-workshop.md). Q-02.P7 does not assign a review status to any currently identified initial concept that has not yet been reviewed, and it does not mean those amounts, or any later contribution, are already posted.

Approved T-00 creation of a capital concept:

1. Every new capital concept is born in status `DRAFT`.
2. At creation, the concept’s nature is identified as initial capital or later contribution.
3. At creation, the owner to whom the concept is attributed is identified.
4. Creation is recorded in history.
5. Creation does not generate accounting recognition or a journal entry.
6. After creation, the concept must follow the applicable rules of Q-02.P1 through Q-02.P6.

T-00 eight fields required by Q-02.P7: origin — none, the concept does not yet exist; destination — `DRAFT`; conditions — a new capital concept is created, nature and attributed owner are identified; action — creation of the concept; authorized actor — this approval does not name a creating role beyond identifying the attributed owner, and Q-15 remains open; required evidence and approvals — creation does not require recognition approvals, and the concept must follow Q-02.P1 through Q-02.P6; history and versions — creation is recorded in history; accounting recognition — creation does not generate accounting recognition or a journal entry. T-00 does not assign `DRAFT` to any currently identified initial concept. T-01 through T-58 were approved on 2026-12-25; see [capital-concept-transition-graph.md](capital-concept-transition-graph.md).

Approved T-59 permanence in `PENDING_APPROVAL`:

1. When neither owner has approved and no partial approval exists, the concept remains in `PENDING_APPROVAL`.
2. Mere passage of time does not cause a status transition.
3. Mere passage of time does not create a new version.
4. Mere passage of time does not generate an accounting journal entry.
5. Later approvals and rejections require explicit and audited actions.

T-59 is a permanence rule, not a transition between distinct states. T-59 eight fields required by Q-02.P7: origin — `PENDING_APPROVAL`; destination — `PENDING_APPROVAL`; conditions — neither owner has approved and no partial approval exists; action — no status-changing action; mere passage of time does not cause a transition; authorized actor — permanence requires no actor; later approvals and rejections require explicit audited actions via approved transitions T-17, T-18, T-25, and T-26; required evidence and approvals — permanence requires no new evidence or approval; history and versions — mere passage of time does not create a new version; accounting recognition — mere passage of time does not generate a journal entry. T-59 does not itself execute T-17, T-18, T-25, or T-26; those transitions are approved separately (2026-12-25). The full transition graph is documented in [capital-concept-transition-graph.md](capital-concept-transition-graph.md).

---

## 6. Recognition timing models (Q-22)

None of these models is approved.

### CR-A — Application

Capital is recognized when an eligible use posts with owner funding.

Transfer-in is cash only. Principal attribution creates capital.

Risk: capital can be credited without a matching prior funding trail.

### CR-B — Contribution-in

Capital is recognized when owner cash is classified as capital on inflow.

Later principal payment reduces liability only.

Risk: if principal is also credited, the same money is counted twice. CR-B therefore requires a rule that principal payment never re-recognizes already recognized inflow capital.

### CR-C — Linked trail (proposed for discussion)

1. Owner funding opens or increases a FundingTrail. Cash increases. Capital is unchanged.
2. An eligible use consumes trail remainder and recognizes capital once.
3. Recognition amount cannot exceed remaining trail amount unless an approved exception is recorded.

This model keeps bank cash, funding availability, and recognized capital as three balances.

Until Q-22/Q-23 are answered, the domain requires:

- Explicit funding owner on any capital-claimed principal split.
- A documented posting recipe that recognizes each euro of capital once.
- No implementation of automatic capital credit.

---

## 7. Funding trail example (joint account)

Typical sequence when Kevin funds principal through the joint account:

1. Kevin transfers amount `P` into the joint account → `owner_transfer_in`, FundingTrail opened for Kevin. Cash increases. Capital unchanged.
2. Mortgage principal `P` is paid from joint, split funding Kevin, linked to the trail.
3. Eligible capital is recognized once, according to the approved CR model.

Anti-patterns:

- Recognizing capital on transfer-in **and** again on principal payment without a no-double-count rule.
- Recognizing capital on principal payment with `joint_pool` funding.
- Inferring Kevin funded the payment from the joint account alone.
- Treating the 50/50 interest allocation as capital attribution for principal.

---

## 8. Relationship to other layers

| Event | AllocationRule | Funding | Capital | Principal outstanding | Ownership | Equalization |
|-------|----------------|---------|---------|-----------------------|-----------|--------------|
| Utilities 100.00 from joint | 50/50 expense share | `joint_pool` | None | Unchanged | Unchanged | Unchanged |
| Interest `I` from joint | 50/50 expense share | `joint_pool` | None | Unchanged | Unchanged | Unchanged |
| Principal `P` from joint, Kevin funded and recognized | N/A | Kevin | Kevin +P | Decreases by P | Unchanged | Gap changes by P |
| Principal `P` from joint, unattributed | N/A | `unattributed` | None until attributed and recognized | Decreases by P | Unchanged | Unchanged |
| Approved initial 26407.00 / 34700.00 | N/A | N/A | Eligible initial capital; journal recognition waits for remaining Q-02 completion after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 | Unchanged | Unchanged | Starting difference 8293.00; official after remaining Q-02 posting |

Expense allocation creates **who bears the expense**, not **who contributed capital**.

---

## 9. Initial contributions

Approved figures are stored with owner-and-concept traceability. Eligibility is approved. Journal recognition posting remains gated on remaining Q-02 completion. Approved Q-02.P1 also requires payment date, evidence type, document reference when present, declaration when applicable, review status, and identity and date of each approval. Approved Q-02.P2 enumerates the allowed review statuses. Approved Q-02.P3 requires every rejection to record the owner, date, and reason, and blocks a `REJECTED` concept from generating any journal entry. Approved Q-02.P4: each posted initial-capital concept has its own recognition journal entry, with traceability to origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Approved Q-02.P5 also requires the document reference, type, amount, date, concept, attributed payer, and review result to be retained. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions and does not modify, recalculate, or reopen these already identified initial-capital concepts.

| Owner | Concept | Amount | Eligibility |
|-------|---------|--------|-------------|
| Kevin | Arras | 20000.00 | Eligible initial capital |
| Kevin | Tasación | 707.00 | Eligible initial capital |
| Kevin | Bróker hipotecario | 3000.00 | Eligible initial capital |
| Kevin | Inmobiliaria | 2700.00 | Eligible initial capital |
| Kevin total | | 26407.00 | |
| Beatriz | Inmobiliaria | 2700.00 | Eligible initial capital |
| Beatriz | G.N.R. | 2500.00 | Eligible initial capital |
| Beatriz | Entrada no financiada | 8000.00 | Eligible initial capital |
| Beatriz | ITP | 19600.00 | Eligible initial capital |
| Beatriz | Seguros del primer año | 1900.00 | Eligible initial capital |
| Beatriz total | | 34700.00 | |

```text
26407.00 + 34700.00 = 61107.00
34700.00 − 26407.00 = 8293.00
20000.00 + 8000.00 = 28000.00 purchase-price cash
280000.00 − 252000.00 = 28000.00
61107.00 − 28000.00 = 33107.00 other payments and expenses
```

Amount, composition, and eligibility are confirmed by both owners. After remaining Q-02 completion and posting, recognized initial capital is 26407.00 and 34700.00, and the official starting gap is 8293.00. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean those amounts are already posted. T-00 does not assign `DRAFT` to those already identified initial concepts. Q-02.P6 does not modify, recalculate, or reopen these already identified initial-capital concepts. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. These figures are not legal ownership shares and not property equity.

---

## 10. Equalization attribution of amortized capital

EQ-8 is approved. After funding and recognition rules allow attribution of monthly amortized principal `P`:

```text
D_applied = min(D_target, P, G)
Kevin     = (P + D_applied) / 2
Beatriz   = (P − D_applied) / 2
```

`D_target` starts at 200.00 EUR. `G` is the pending equalization balance. Interest is excluded. Neither attribution is negative, and the sum equals `P`. An unapplied remainder stays pending for later periods. Funding of `P` remains a separate pending question. See [equalization.md](equalization.md).

---

## 11. Clarifications required

| ID | Question |
|----|----------|
| CA-1 | Default funding mode for new joint outflows: `unattributed` or `joint_pool`? |
| CA-2 | Does owner-funded mortgage principal auto-recognize as CapitalContribution on post? |
| CA-3 / Q-07 / Q-23 | How are personal→joint transfers linked to later principal payments to avoid double counting? |
| CA-5 / Q-02 | Remaining documentary and posting questions after approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59. Q-02 is not closed. Still pending: application to each currently identified initial concept; application of the approved transition graph to each currently identified initial concept. Q-02.P7 requires that graph and does not itself approve the candidate transitions (now approved as T-01 through T-58 on 2026-12-25). T-00 and T-59 are approved. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. The currently identified initial amounts are not posted. No currently identified initial concept that has not yet been reviewed is assigned a review status. T-00 does not assign `DRAFT` to those already identified initial concepts |
| Q-22 | Which recognition timing model: CR-A, CR-B, or CR-C? |
| Q-27 | How are owner payments made outside the joint account recorded when personal accounts are out of MVP scope? |
