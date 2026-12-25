# Capital concept review-status transition graph (Q-02)

Status: **APROBADA POR AMBOS PROPIETARIOS** (Kevin and Beatriz, 2026-12-25).

This document records the complete directed transition graph **T-00** through **T-59** among the Q-02.P2 review statuses. **T-00** and **T-59** were approved on 2026-12-21. **T-01** through **T-58** were approved on 2026-12-25 as set out below.

**Q-02 remains open.** Approving the graph documentarily does not apply the review/evidence/dual-approval workflow to each currently identified initial-capital concept, does not assign any review status to those concepts, and does not post initial amounts. Applying the graph to each concept and generating recognition entries remains pending.

Cross-references: [decision-workshop.md](decision-workshop.md) (workshop record and summary table), [unresolved-decisions.md](unresolved-decisions.md), [docs/open-questions.md](../../docs/open-questions.md).

---

## Summary

| Classification | Transition IDs | Count |
|----------------|----------------|-------|
| Allowed directed transitions | T-01, T-02, T-09, T-16, T-17, T-18, T-25, T-26, T-35, T-41, T-42, T-49 | 12 |
| Prohibited directed transitions | T-03–T-08, T-10–T-15, T-19–T-24, T-27–T-34, T-36–T-40, T-43–T-48, T-50–T-56 | 44 |
| Lifecycle rules (not directed pairs) | T-57, T-58 | 2 |
| Creation and permanence (approved 2026-12-21) | T-00, T-59 | 2 |

### Key invariants (prohibited transitions enforce these)

1. **`SUPERSEDED` is strictly terminal** — T-50 through T-56 are **PROHIBIDA**. A superseded version cannot re-enter the workflow.
2. **`REJECTED` and `POSTED` are never reopened directly** — T-29 through T-34 and T-43 through T-48 are **PROHIBIDA**. Reprocessing uses a new corrected version (T-57); accounting correction of posted amounts uses explicit adjustment/reversal entries, not status rollback.
3. **No skipping to `APPROVED` or `POSTED`** — Direct edges to `APPROVED` or `POSTED` from states that have not completed evidence and dual approval (or explicit audited posting from `APPROVED`) are **PROHIBIDA** (e.g. T-05, T-06, T-12, T-13, T-19, T-20, T-27, T-33, T-34, T-55, T-56).
4. **No bypass of evidence or dual approval** — Transitions that would recognize, partially approve, reject, or post without the sequence defined in Q-02.P1–P06 are **PROHIBIDA**.

The same graph applies to later, non-initial capital contributions under approved Q-02.P6.

---

## Allowed directed transitions (12)

Each record uses the eight mandatory Q-02.P7 fields. Unless noted, **authorized actor** remains subject to **Q-15** for general roles and permissions.

### T-01 — `DRAFT` → `PENDING_EVIDENCE`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `DRAFT`.
2. **Destination:** `PENDING_EVIDENCE`.
3. **Conditions:** Basic concept fields are complete — concept, amount, date, attributed owner, and nature (initial capital or later contribution) — but documentary evidence or a complete exceptional declaration under Q-02.P1/P5 is still missing.
4. **Action:** Explicit submission or identification of the concept as awaiting evidence or declaration.
5. **Authorized actor:** Actor who may edit or advance draft capital concepts; Q-15 remains open.
6. **Evidence and approvals:** No recognition approvals required; evidence or declaration not yet attached.
7. **History and versions:** Transition recorded in history; no new version.
8. **Accounting recognition:** No journal entry.

### T-02 — `DRAFT` → `PENDING_APPROVAL`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `DRAFT`.
2. **Destination:** `PENDING_APPROVAL`.
3. **Conditions:** Draft is complete and already includes valid supporting documentation or a complete exceptional declaration under Q-02.P1/P5.
4. **Action:** Attachment or confirmation of valid evidence or complete exceptional declaration, moving the concept to await owner approvals.
5. **Authorized actor:** Actor who may attach evidence and advance the concept; Q-15 remains open.
6. **Evidence and approvals:** Valid supporting documentation or complete exceptional declaration required; owner express approvals not yet recorded.
7. **History and versions:** Transition recorded in history; prior draft content retained.
8. **Accounting recognition:** No journal entry.

### T-09 — `PENDING_EVIDENCE` → `PENDING_APPROVAL`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PENDING_EVIDENCE`.
2. **Destination:** `PENDING_APPROVAL`.
3. **Conditions:** Valid supporting documentation or a complete exceptional declaration under Q-02.P1/P5 is attached and meets acceptance criteria.
4. **Action:** Attachment or acceptance of valid evidence or complete exceptional declaration.
5. **Authorized actor:** Actor who may attach and submit evidence; Q-15 remains open.
6. **Evidence and approvals:** Valid supporting documentation or complete exceptional declaration; dual owner approvals not yet recorded.
7. **History and versions:** Transition recorded in history; evidence reference retained.
8. **Accounting recognition:** No journal entry.

### T-16 — `PENDING_APPROVAL` → `PENDING_EVIDENCE`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PENDING_APPROVAL`.
2. **Destination:** `PENDING_EVIDENCE`.
3. **Conditions:** An owner requests additional or clarifying evidence under Q-02.P5 because documentation is incomplete, ambiguous, or contradictory, before issuing approval or rejection.
4. **Action:** Owner request to return the concept for additional or clarifying evidence.
5. **Authorized actor:** Kevin or Beatriz (either owner).
6. **Evidence and approvals:** Request recorded; no new recognition approval; existing evidence retained without silent overwrite.
7. **History and versions:** Transition recorded in history; prior evidence and decisions not overwritten.
8. **Accounting recognition:** No journal entry.

### T-17 — `PENDING_APPROVAL` → `PARTIALLY_APPROVED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PENDING_APPROVAL`.
2. **Destination:** `PARTIALLY_APPROVED`.
3. **Conditions:** Express approval by one owner while the other has not yet pronounced, per Q-02.P3.
4. **Action:** Express approval by one owner.
5. **Authorized actor:** Kevin or Beatriz (the approving owner).
6. **Evidence and approvals:** Approver identity and date retained per Q-02.P1; second owner approval not yet recorded.
7. **History and versions:** Partial approval recorded in history; does not overwrite prior content.
8. **Accounting recognition:** No journal entry.

### T-18 — `PENDING_APPROVAL` → `REJECTED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PENDING_APPROVAL`.
2. **Destination:** `REJECTED`.
3. **Conditions:** Express rejection by either owner, per Q-02.P3.
4. **Action:** Express rejection by an owner.
5. **Authorized actor:** Kevin or Beatriz (the rejecting owner).
6. **Evidence and approvals:** Rejection records owner, date, and reason per Q-02.P3.
7. **History and versions:** Rejection preserved in history; prior content not overwritten.
8. **Accounting recognition:** Blocked from generating any journal entry.

### T-25 — `PARTIALLY_APPROVED` → `REJECTED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PARTIALLY_APPROVED`.
2. **Destination:** `REJECTED`.
3. **Conditions:** Express rejection by an owner, per Q-02.P3.
4. **Action:** Express rejection by an owner.
5. **Authorized actor:** Kevin or Beatriz (the rejecting owner).
6. **Evidence and approvals:** Rejection records owner, date, and reason; prior partial approval retained.
7. **History and versions:** Prior partial approval and rejection preserved; history not overwritten.
8. **Accounting recognition:** Blocked from generating any journal entry.

### T-26 — `PARTIALLY_APPROVED` → `APPROVED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `PARTIALLY_APPROVED`.
2. **Destination:** `APPROVED`.
3. **Conditions:** Express approval by the second owner so both owners have approved and Q-02.P1/P5 recognition requirements are satisfied.
4. **Action:** Express approval by the second owner completing dual approval.
5. **Authorized actor:** Kevin or Beatriz (the second approving owner).
6. **Evidence and approvals:** Both owners’ express approvals recorded with identity and date; evidence or declaration complete per Q-02.P1/P5.
7. **History and versions:** Both approvals retained with identity and date; history not overwritten.
8. **Accounting recognition:** Does **not** automatically generate a journal entry (`APPROVED` ≠ `POSTED`).

### T-35 — `REJECTED` → `SUPERSEDED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `REJECTED`.
2. **Destination:** `SUPERSEDED`.
3. **Conditions:** A corrected new version is created per Q-02.P3 (see T-57).
4. **Action:** Creation of the corrected new version that supersedes the rejected version.
5. **Authorized actor:** Actor authorized to create a corrected version; Q-15 remains open.
6. **Evidence and approvals:** New version starts fresh per T-57; link to replacing version recorded.
7. **History and versions:** Full traceability preserved; bidirectional link to the replacing version.
8. **Accounting recognition:** No journal entry on the rejected/superseded version.

### T-41 — `APPROVED` → `POSTED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `APPROVED`.
2. **Destination:** `POSTED`.
3. **Conditions:** Concept is `APPROVED` with evidence, declaration, and dual approval complete; explicit audited posting action is performed per Q-02.P4.
4. **Action:** Explicit, audited posting action that generates the individual recognition journal entry for that concept — one entry per concept; never automatic on reaching `APPROVED`.
5. **Authorized actor:** Actor authorized to perform recognition posting; Q-15 remains open.
6. **Evidence and approvals:** Evidence or declaration and both approvals must already be complete; posting is distinct from approval.
7. **History and versions:** Posting and link to journal entry recorded in history.
8. **Accounting recognition:** Generates the individual recognition journal entry for that concept per Q-02.P4.

### T-42 — `APPROVED` → `SUPERSEDED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `APPROVED`.
2. **Destination:** `SUPERSEDED`.
3. **Conditions:** Formal substitution by a corrected new version before posting (no recognition entry yet).
4. **Action:** Formal substitution taking effect (corrected new version created and linked per T-57/T-58).
5. **Authorized actor:** Actor authorized to create a substituting corrected version; Q-15 remains open.
6. **Evidence and approvals:** Substitution recorded; new version undergoes Q-02.P1–P6 again.
7. **History and versions:** Traceability and bidirectional link to the replacing version preserved.
8. **Accounting recognition:** No journal entry existed on the superseded version; no silent rewrite.

### T-49 — `POSTED` → `SUPERSEDED`

**APROBADA POR AMBOS PROPIETARIOS.**

1. **Origin:** `POSTED`.
2. **Destination:** `SUPERSEDED`.
3. **Conditions:** Formal substitution by a corrected new version after posting.
4. **Action:** Formal substitution taking effect (corrected new version created and linked per T-57/T-58).
5. **Authorized actor:** Actor authorized to initiate substitution of a posted concept; Q-15 remains open.
6. **Evidence and approvals:** Substitution recorded; accounting correction of posted amounts uses explicit adjustment/reversal entries, not mutation of the original posted entry.
7. **History and versions:** Traceability and bidirectional link preserved; original posted entry and history never silently overwritten.
8. **Accounting recognition:** NEVER mutates, overwrites, or deletes the original posted journal entry; any accounting correction must use an explicit, auditable adjustment/reversal entry.

---

## Prohibited directed transitions (44)

**APROBADA POR AMBOS PROPIETARIOS** — the following directed transitions are **PROHIBIDA**. Attempting them would violate Q-02.P1–P7 or the invariants above.

| IDs | Justification (aligned with Q-02.P1–P7) |
|-----|----------------------------------------|
| **T-03** | Cannot move from `DRAFT` to `PARTIALLY_APPROVED` without valid evidence or declaration and without the first owner approval from `PENDING_APPROVAL` (Q-02.P1, Q-02.P3). |
| **T-04** | Rejection to `REJECTED` is allowed only from `PENDING_APPROVAL` (T-18) or `PARTIALLY_APPROVED` (T-25), not from `DRAFT` (Q-02.P3). |
| **T-05** | Cannot reach `APPROVED` from `DRAFT` without evidence, dual approval, and the allowed intermediate states (Q-02.P1, Q-02.P2). Reaching `APPROVED` must not itself imply posting. |
| **T-06** | Cannot reach `POSTED` from `DRAFT`; `POSTED` requires dual approval, evidence, and explicit posting from `APPROVED` (Q-02.P2, Q-02.P4, T-41). |
| **T-07** | Cannot supersede from `DRAFT` without a defined correction/substitution path; `SUPERSEDED` follows formal substitution (T-42, T-49, T-35, T-58). |
| **T-08** | Cannot return from `PENDING_EVIDENCE` to `DRAFT` without bypassing audit; edit-in-place rules are not an approved backward edge (implicit transitions prohibited, Q-02.P7). |
| **T-10**–**T-14** | From `PENDING_EVIDENCE`, cannot skip to `PARTIALLY_APPROVED`, `REJECTED`, `APPROVED`, `POSTED`, or `SUPERSEDED` without first `PENDING_APPROVAL` (T-09) and subsequent allowed edges (Q-02.P1–P3). |
| **T-15** | Cannot return from `PENDING_APPROVAL` to `DRAFT` via an approved backward edge; would erase audit trail (Q-02.P7 historical immutability). |
| **T-19** | Simultaneous dual approval from `PENDING_APPROVAL` must pass through `PARTIALLY_APPROVED` (first approval T-17, second T-26); direct `APPROVED` edge prohibited. |
| **T-20** | Cannot post from `PENDING_APPROVAL`; must reach `APPROVED` then explicit T-41 posting (Q-02.P2, Q-02.P4). |
| **T-21** | Substitution from `PENDING_APPROVAL` to `SUPERSEDED` is not an approved path; use rejection and corrected version or completion of approval workflow. |
| **T-22**–**T-24** | From `PARTIALLY_APPROVED`, cannot move to `DRAFT`, `PENDING_EVIDENCE`, or `PENDING_APPROVAL`; would withdraw or invalidate recorded partial approval without an approved rule (Q-02.P3, Q-02.P7). |
| **T-27** | Cannot post from `PARTIALLY_APPROVED`; must complete T-26 to `APPROVED` then T-41 (Q-02.P2, Q-02.P4). |
| **T-28** | Substitution from `PARTIALLY_APPROVED` to `SUPERSEDED` is not approved; complete approval, reject, or formal correction paths only. |
| **T-29**–**T-34** | **`REJECTED` is not reopened directly** — corrected new version required (Q-02.P3, T-57); no edge to `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `APPROVED`, or `POSTED`. |
| **T-36**–**T-40** | From `APPROVED`, cannot regress to earlier workflow states or reject; corrections use substitution (T-42) or posting (T-41) only (Q-02.P2, Q-02.P3). |
| **T-43**–**T-48** | **`POSTED` is not reopened directly** — no rollback to `DRAFT`, `PENDING_EVIDENCE`, `PENDING_APPROVAL`, `PARTIALLY_APPROVED`, `REJECTED`, or `APPROVED`; posted entries are not silently rewritten (Q-02.P4, historical immutability). |
| **T-50**–**T-56** | **`SUPERSEDED` is strictly terminal** — no outbound transitions (Q-02.P2, Q-02.P7). |

---

## Lifecycle rules (not directed pairs among existing states)

### T-57 — Starting status of a corrected new version

**APROBADA POR AMBOS PROPIETARIOS.**

Every corrected new version created after `REJECTED`, `APPROVED`, or `POSTED`:

1. Starts in `DRAFT`, consistent with T-00.
2. Keeps a reference to the previous version and its complete history.
3. Does not inherit prior approvals, rejections, declarations, or evidence automatically (Q-02.P3).
4. Does not generate a journal entry at creation.

Eight Q-02.P7 fields (lifecycle event): **origin** — prior version in `REJECTED`, `APPROVED`, or `POSTED`; **destination** — new version in `DRAFT`; **conditions** — corrected new version created to reprocess or substitute; **action** — creation of corrected new version; **authorized actor** — Q-15 remains open; **evidence and approvals** — none inherited; full Q-02.P1–P6 apply again; **history and versions** — link to previous version and full prior history retained; **accounting recognition** — no journal entry at creation.

### T-58 — Fate of the previous version on substitution

**APROBADA POR AMBOS PROPIETARIOS.**

1. A `REJECTED` version becomes `SUPERSEDED` via **T-35** when the corrected new version is created.
2. An `APPROVED` version becomes `SUPERSEDED` via **T-42** when formal substitution takes effect.
3. A `POSTED` version becomes `SUPERSEDED` via **T-49** when formal substitution takes effect.
4. In all cases: preserve traceability and bidirectional links; never silently overwrite or mutate posted journal entries (accounting corrections use explicit adjustment/reversal entries).

Eight Q-02.P7 fields (lifecycle coordination): **origin** — `REJECTED`, `APPROVED`, or `POSTED` previous version; **destination** — same version moves to `SUPERSEDED` when substitution rules apply; **conditions** — corrected new version created or formal substitution takes effect per T-35/T-42/T-49; **action** — supersession linked to new version; **authorized actor** — Q-15 remains open; **evidence and approvals** — per underlying T-35, T-42, or T-49; **history and versions** — full traceability and bidirectional link; **accounting recognition** — no mutation of original posted entries.

---

## Financial and scope consequences

- This approval does **not** close **Q-02**.
- It does **not** assign a review status to any currently identified initial concept.
- It does **not** post Kevin 26407.00, Beatriz 34700.00, or any later contribution.
- It does **not** modify Q-02.P1–P7, T-00, T-59, Q-03, Q-01, EQ-8, or Q-11.P1–P10.
- It does **not** authorize application code, Prisma models, migrations, or UI.
- The graph under Q-02.P6 applies equally to later, non-initial capital contributions.