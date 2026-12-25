# Historical Data Handling

Status: **proposed**

Related ADR: [ADR-0008](../../docs/architecture/decisions/ADR-0008-historical-immutability.md)

---

## 1. Approved constraints

1. Historical allocation rules must never be retroactively overwritten.
2. Reconciled transactions must never be deleted.
3. Corrections must be auditable.
4. Every balance must be reproducible from underlying ledger entries as of a date.

---

## 2. Effective-dated configuration

### AllocationRule

- Each rule has `effectiveFrom` (inclusive) and optional `effectiveTo`.
- To change a split from 50/50 to another approved ratio starting on a future date, insert a new rule. Do not edit the old rule’s percentages.
- Allocation for a Transaction uses the rule effective on the transaction’s allocation date (Q-26: booking date vs value date vs override).
- The applied cents are stored on AllocationApplication.

### Mortgage terms

- Contractual rate/term changes, if they ever occur, are new amendment records. Past amortization lines remain.
- Extraordinary repayments alter **future** schedule projections. Past posted installments stay as posted.
- Schedule versions are retained; regeneration does not delete prior projection rows.

### Equalization policy

- Active policy is versioned with effective dates.
- The approved MVP policy is a 200.00 EUR monthly net capital difference in favor of Kevin. EQ-8 limits the applied differential to `min(D_target, P, remainingBalance)`. Future policy changes, if ever approved, insert a new version.
- Changing the contribution policy does not rewrite past EqualizationEntries or past CapitalContributions.
- Each period’s applied differential is derived from the pending target, amortized principal, and the remaining equalization balance, not from a stored 42-month term.
- Approved Q-11.P4: each equalization period retains `P`, `D_calculated`, `D_posted`, `kevin_allocation`, `beatriz_allocation`, `residual_recipient` when a residual cent exists, `rounding_adjustment`, and `rounding_policy_version`. Historical period figures stay attached to the stored rounding-policy version and are not rewritten when a later policy is chosen.
- Approved Q-11.P5: if posting the last cent would invert equalization, the close is not forced, the cent is conserved as pending, negative capital attributions are not allowed, the pending equalization differential is not exceeded, and the balance remains open until it can be resolved respecting the approved accounting priorities. A later close of that conserved cent must remain auditable from the stored period figures.
- Approved Q-11.P6: residual-cent assignment alternates between Kevin and Beatriz. Kevin is the first recipient. Alternation advances only when a residual cent actually needs assignment. Historical `residual_recipient` values stay attached to the stored period figures.
- Approved Q-11.P7: when two whole-cent attribution pairs are equally close to the calculated differential, the tie is resolved using the same alternating sequence of Q-11.P6. Kevin remains the first recipient. Tie resolution and residual assignment belong to the same accounting event, and one residual consumes a single alternation turn. Historical posted pairs stay attached to the stored period figures.
- Approved Q-11.P8: if the pending cent can be assigned without inverting equalization, it is assigned respecting the priorities of Q-11.P1 and the assignment rules of Q-11.P2–P7. If assigning the last cent would invert equalization, the close is not forced and the cent remains pending. If no later operation allows resolving it, the 0.01 EUR balance remains open, without artificial adjustments or tolerance closures. A later assignment of that conserved cent, or a remaining open 0.01 EUR balance, must remain auditable from the stored period figures.
- Approved Q-11.P9: residuals in 50/50 splits use two independent alternating sequences, one for 50/50 capital residuals and one for 50/50 expense residuals. Each sequence starts with Kevin and advances only when a real residual exists. Historical residual assignments stay attached to the stored application figures and are not rewritten when a later policy is chosen. These sequences are independent of each other and of the Q-11.P6 / Q-11.P7 equalization sequence.
- Approved Q-11.P10: HALF-UP is the general monetary rounding mode. Historical records are not recalculated automatically when HALF-UP is adopted. Their amounts and the rounding-policy version with which they were generated stay in force. Q-11 is resolved and closed documentarily. Closing Q-11 does not rewrite historical amounts.

### Legal ownership

- If legal shares are later recorded, they are stored with an effective date.
- Historical capital and expense reports are not rewritten to match a newly recorded share.

---

## 3. As-of reporting

Reports that show history must accept an `asOf` date (and optional period range) and:

1. Include only journal entries whose economic date is ≤ asOf. The economic date field is Q-26 / feature-spec confirmation; proposed default is booking date for cash and `recognizedAt` date for capital.
2. Apply AllocationApplication rows, which already embed the rule effective on each transaction date.
3. Include CapitalContributions recognized on or before asOf, excluding those reversed on or before asOf.
4. Show mortgage outstanding from opening liability and principal postings as of that date.
5. Show legal ownership as unspecified unless a share effective on that date exists.

**Prohibition:** do not recompute old periods using the current allocation rule, current policy, or current ownership assumption.

Provisional declared gap and recognized gap remain separately labeled in historical views.

---

## 4. Immutability tiers

| Data | Soft-editable before post | Immutable after reconcile | Correct via |
|------|---------------------------|---------------------------|-------------|
| Draft transaction | Yes | N/A | Edit/void draft |
| Posted transaction | No amount/account rewrite | Yes locked | Reversal |
| Reconciled transaction | No | Yes | Reversal + new post |
| Journal lines | No | Yes | Reversing entry |
| AllocationRule past period | No | Yes | Superseding rule |
| AllocationApplication | No after post | Yes | New application linked to correction |
| Recognized CapitalContribution | No silent amount change | Yes | Reverse recognition |
| FundingTrail remainder | No silent rewrite | Yes | Reversal / adjusting trail entry |
| EqualizationEntry | Never | Never | Append only |
| AuditLog | Never | Never | Append only |
| Document binary | Replace only with new version record | Prefer versioning | New Document version |
| Mortgage amortization prior version | No | Yes | New schedule version |

---

## 5. Import history

BankImport batches are retained:

- Raw fingerprint / checksum for duplicate detection.
- Link to created Transactions.
- Re-import of the same statement must not create duplicate posted movements (Q-08).

Failed or partial imports must be visible and restartable without corrupting posted history.

Raw payloads stay on the NAS. They are never committed to git.

---

## 6. Opening / backfill history

When entering history before go-live:

1. Prefer importing bank statements for the period covered.
2. Opening journal entries must be explicit (`opening_balance` source type).
3. Opening bank cash comes from statements.
4. Opening mortgage liability may be posted as 252000.00 only as an opening liability, subject to Q-24.
5. Approved initial eligible capital remains unposted to `EQUITY.CAPITAL.*` until remaining Q-02 completion. Approved Q-02.P1 requires documentary evidence or an identified exceptional declaration and express approval by Kevin and Beatriz before any recognition entry. Approved Q-02.P2: `APPROVED` and `POSTED` are distinct; dual approval does not automatically generate a recognition entry; later corrections preserve history; previous approvals, declarations, evidence, and decisions are never silently overwritten; substituted concepts keep a reference to the replacing version. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry; reprocessing requires a new corrected version that keeps a reference to the previous concept and its complete history; previous-version approvals, rejections, declarations, and evidence are never overwritten or automatically transferred. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept; correction or substitution of one concept does not silently modify other concepts or their entries; the history of corrections and version relationships follows the already approved historical-immutability decisions. Approved Q-02.P5: document review results remain part of the retained traceability; documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: later contributions keep their real date and their own history; extending Q-02.P1 through Q-02.P5 to later contributions does not modify historical records retroactively and does not modify, recalculate, or reopen already identified initial-capital concepts. Approved Q-02.P7: transition effects on history and versions must be documented; previous approvals, evidence, and decisions are not overwritten. Approved T-00: creation of a new capital concept is recorded in history and does not generate a journal entry. Approved T-59: mere passage of time does not create a new version. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Eligibility of the listed concepts is already decided. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified amounts are already posted. T-00 does not assign `DRAFT` to those already identified initial concepts.
6. Do not invent missing bank transactions to force capital numbers, bank balances, or the 8293.00 gap to match.
7. Store the pending equalization balance from current recognized capital each period. Do not persist 42 months as an immutable catch-up duration.

---

## 7. Edge cases

| Case | Handling |
|------|----------|
| Rule change mid-month | Each transaction uses its own effective rule by date; applications are stored |
| Backdated transaction after rule change | Uses rule effective on transaction allocation date, not entry date; AuditLog records entry time |
| Reversal in a later period | Original period reports stay unchanged if corrections are dated on the correction day; same-economic-date adjusting entries require an explicit correction policy |
| Document replaces prior PDF | New Document row; prior retained or marked superseded |
| Recognition after asOf | As-of report before recognition still shows declared/provisional status |
| Legal share recorded years later | Ownership layer changes from that effective date forward; earlier capital history remains capital history |
