# Reversals and Corrections

Status: **proposed**

---

## 1. Approved constraints

1. Never delete reconciled financial transactions.
2. Corrections must be auditable.
3. Preserve audit history.
4. Every balance remains reproducible from ledger entries after correction.
5. Corrections must keep the seven financial layers consistent with each other.

---

## 2. Correction strategies

### Strategy A — Full reversal + replacement (preferred for wrong amount or account)

1. Post a reversing JournalEntry that mirrors the original lines (debits↔credits) with `reversesEntryId`.
2. Mark the original Transaction `reversed`.
3. Link a reversing Transaction if the bank movement also reverses; otherwise post an adjusting cash entry only when bank evidence requires it.
4. Post a new correct Transaction / JournalEntry if needed.
5. Write AuditLog with reason, actor, timestamps.
6. If capital was recognized, reverse CapitalContribution, restore FundingTrail remainder if applicable, and append EqualizationEntry.

### Strategy B — Adjusting entry (preferred for classification-only errors with correct cash)

When bank cash amount was correct but classification or funding was wrong:

1. Leave original bank cash lines intact, or reverse only the non-cash classification lines, according to the journal structure.
2. Post adjusting lines that move amounts between expense, liability, and capital accounts.
3. Retain the prior split snapshot as superseded; attach a new split version linked to the adjustment.
4. Recompute AllocationApplication through a correcting application, not by rewriting history silently.
5. Write AuditLog and capital/equalization adjustments as needed.

**Proposed rule:** reconciled Transactions keep an immutable historical split snapshot. Corrections attach a new split version plus journal adjustment.

### Strategy C — Draft void

Unposted `draft` / unreconciled `imported` rows may be voided. Prefer void over hard delete once an id was shared. Write AuditLog if the row was user-visible.

---

## 3. Layer-specific corrections

| Mistake | Layer | Correction |
|---------|-------|------------|
| Utilities classified as insurance | Expense | Adjusting entry between expense accounts; new AllocationApplication |
| Interest posted as principal | Interest / principal | Reverse classification lines; restore liability; reverse any capital that depended on the wrong principal |
| Principal marked Kevin but should be `joint_pool` | Capital / funding | Reverse `EQUITY.CAPITAL.kevin` if recognized; set funding `joint_pool`; EqualizationEntry |
| Transfer-in and principal both recognized as capital | Capital | Reverse one recognition; link funding trail; AuditLog |
| Confirmed initial contribution recognized too early | Capital | Reverse recognition; status back to a non-recognized state or `rejected`; reverse journal equity |
| Wrong amount on recognized contribution | Capital | Reverse full contribution; post new correct recognition |
| Bank duplicate imported and posted | Bank | Reverse the duplicate posting; keep both rows for audit |
| Allocation rule found wrong for a closed period | Expense shares | Do not edit the old rule. Either leave history, or post explicit approved adjusting applications |

Never edit a `recognized` amount in place.  
Never change legal ownership as a side effect of a money correction.  
Never “fix” equalization by editing the gap; correct the underlying recognized capital.

Approved Q-02.P2: later corrections of initial-capital concepts must preserve history. Previous approvals, declarations, evidence, and decisions must never be silently overwritten. A substituted concept is `SUPERSEDED` and keeps its traceability and a reference to the version that replaces it. Approved Q-02.P3: a `REJECTED` concept is blocked from accounting recognition and cannot generate any journal entry. To reprocess a rejected concept, a new corrected version must be created. That new version keeps a reference to the previous concept and its complete history, and it again undergoes Q-02.P1 and Q-02.P2, including express approval by both owners. Approvals, rejections, declarations, and evidence of previous versions are never overwritten and are never automatically transferred to the new version. Approved Q-02.P4: correction or substitution of one initial-capital concept does not silently modify other concepts or their recognition entries. The history of corrections and the relationships between versions is preserved according to the already approved historical-immutability decisions. Approved Q-02.P5: previous document references and review results are not silently overwritten; incomplete, ambiguous, or contradictory documents require additional review rather than silent acceptance. Approved Q-02.P6: later contributions keep their traceability, evidence, approvals, and versions; historical records are not modified retroactively; extending these rules does not modify, recalculate, or reopen already identified initial-capital concepts. Approved Q-02.P7: correction and substitution paths must be explicit, justified, and audited transitions; historical immutability remains in force; previous approvals, evidence, and decisions are not overwritten. Approved T-00: creation of a new capital concept is recorded in history and does not generate a journal entry. Approved T-59: mere passage of time does not create a new version. Approved correction and substitution transitions T-01 through T-58, including T-57 and T-58 (2026-12-25); see [capital-concept-transition-graph.md](capital-concept-transition-graph.md). This does not authorize posting of the currently identified initial amounts, and it does not rewrite the proposed correction strategies above into approved posting recipes.

---

## 4. Allocation rule corrections

Do not reverse allocation rules. Supersede with a new effective-dated rule.

Silent reallocation of closed periods is forbidden.

---

## 5. Import corrections

| Case | Handling |
|------|----------|
| Duplicate import detected | Reject duplicate rows; keep first posted |
| Import created wrong transactions before reconcile | Void if unposted; reverse if posted |
| Bank later reverses a movement | Import or create reversing Transaction; link to original |

---

## 6. Required audit fields on every correction

| Field | Purpose |
|-------|---------|
| actorId | Who |
| at | When |
| reason | Why (free text, required) |
| method | `reversal` \| `adjustment` \| `void` |
| originalEntityRef | What was wrong |
| correctingEntityRef | What fixed it |
| layersAffected | Bank, expense, interest, principal, capital, equalization |

Ownership is listed only if a legal-share record itself is corrected, which is a separate master-data event.

---

## 7. Invariants after correction

1. Journal still balances globally.
2. Bank balance still matches the sum of posted bank lines.
3. Reversed capital no longer counts in equalization.
4. Original reconciled rows still exist for audit inspection.
5. Mortgage outstanding still equals opening principal minus net posted principal reductions.
6. Reports as-of dates before the correction date remain stable if corrections are dated on the correction day. Same-economic-date restatement must be an explicit policy.
7. Approved starting-difference vs posted recognized equalization labels remain truthful after the correction.
