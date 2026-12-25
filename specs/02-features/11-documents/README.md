# Feature: Documents

- Status: **draft**
- Spec: not written yet

## Purpose

Store supporting documents for contributions, expenses, mortgage events, and reconciliations.

## Known approved constraints

- Supporting documents are a product objective
- Do not commit personal banking documents or real bank exports to git
- Persistent document storage on the NAS
- Approved Q-02.P1: initial-capital recognition may rely on invoices, bank transfers, receipts, deeds, bank supporting documents, or other valid documents that prove the payment. When no supporting document exists, an identified exceptional declaration may be used; it must never be presented as documentary evidence. Approved Q-02.P2: previous evidence and declarations are never silently overwritten; substituted concepts keep a reference to the replacing version. Approved Q-02.P3: previous-version declarations and evidence are never overwritten or automatically transferred to a new corrected version. Approved Q-02.P4: each recognition entry keeps traceability to its origin concept, amount, attributed owner, evidence or declaration, and the corresponding approvals. Approved Q-02.P5: in addition to Q-02.P1, possible evidence includes clearly identified bank-statement charges, card-payment receipts, beneficiary certificates, signed contracts and documents that together with the corresponding documentation allow verification that the payment was made, and other verifiable documents that identify amount, date, concept, and payer. The document must allow reasonable verification of payment. A payment-obligation document does not by itself prove payment. Incomplete, ambiguous, or contradictory documents require additional review. Unlisted documents may be accepted through review and approval by both owners. A screenshot, personal note, or unilateral statement that does not allow verification of the payment is not automatically sufficient documentary evidence. When no supporting documentation exists, only the Q-02.P1 exceptional declaration procedure may be used, without presenting that declaration as documentary evidence. Traceability retains document reference, type, amount, date, concept, attributed payer, and review result. Documentary acceptance does not replace express approval by both owners and does not automatically generate a journal entry. Approved Q-02.P6: those documentary rules also apply to later, non-initial capital contributions, without modifying Q-02.P1 through Q-02.P5. Approved Q-02.P7: review-status transitions must be defined, justified, and audited, including required evidence and approvals; previous evidence is not overwritten. Approved T-00: creation identifies the attributed owner and is recorded in history, without generating a journal entry. Approved T-59: later approvals and rejections require explicit and audited actions. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Document storage constraints remain Q-17. Q-02 remains open.

## Open questions

- Q-17 path, size limits, MIME types, backup coupling
- Remaining Q-02 questions, including application of the approved documentary rules to each currently identified initial concept, and application of the approved transition graph to each currently identified initial concept. Approved Q-02.P6 applies Q-02.P1 through Q-02.P5 also to later, non-initial capital contributions. Approved Q-02.P7 requires that graph and does not itself approve the candidate transitions (now approved as T-01 through T-58 on 2026-12-25). T-00 and T-59 are approved. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md.

## Next step

Define storage policy, then write `spec.md` for upload, link-to-entity, and retention.
