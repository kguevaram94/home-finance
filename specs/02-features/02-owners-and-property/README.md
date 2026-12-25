# Feature: Owners and Property

- Status: **draft**
- Spec: not written yet

## Purpose

Persist co-owner identities and the initial property/mortgage configuration used by all financial modules.

## Known approved inputs

- Purchase price 280000 EUR; valuation 315000 EUR
- Mortgage 252000 EUR at 2.05% fixed, 30 years, start 2026-10-16
- Kevin approved initial eligible capital 26407 EUR
- Beatriz approved initial eligible capital 34700 EUR
- Initial difference 8293 EUR in favor of Beatriz
- Combined approved initial eligible capital 61107 EUR
- Amount, composition, and eligibility confirmed by both owners
- Remaining Q-02 posting of recognized capital remains pending. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not mean the currently identified amounts are already posted
- Purchase-price cash 28000 EUR; other payments and expenses 33107 EUR; both groups eligible as initial capital

## Open questions

- Q-04 legal ownership share
- Q-13 Beatriz login identity
- Q-16 equity formula

## Next step

Write `spec.md` for master data only; do not auto-post recognized capital before remaining Q-02 completion. Approved Q-02.P1 requires evidence or an identified declaration and both owners’ approvals. Approved Q-02.P2: dual approval does not automatically generate a recognition entry. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6 applies those rules also to later, non-initial capital contributions and does not reopen already identified initial-capital concepts.
