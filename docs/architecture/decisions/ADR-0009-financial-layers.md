# ADR-0009: Seven financial layers remain distinct

- Status: **proposed**
- Date: 2026-12-21
- Related domain: [specs/01-domain/financial-layers.md](../../../specs/01-domain/financial-layers.md)
- Related open questions: Q-04, Q-16, Q-21

## Context

Home Finance tracks a joint home. Users can otherwise collapse several different money concepts into one “balance”:

- bank cash
- household expenses
- mortgage interest
- mortgage principal
- capital contributions
- legal ownership
- internal equalization

Product vision already requires bank balance, household expenses, individual contributions, mortgage principal repayment, property equity, and internal equalization to stay distinct. This ADR makes that separation a domain invariant, and adds legal ownership as its own unspecified layer.

## Decision

1. Persist and report the seven layers separately.
2. A journal posting may affect more than one layer only through explicit classification, allocation, funding, and recognition steps.
3. Mortgage interest is an expense and never eligible capital.
4. Mortgage principal reduces liability. It becomes capital only after owner funding and recognition.
5. Expense allocation shares cost. It does not create capital, ownership, or equalization progress.
6. Legal ownership percentages remain null until an approved agreement is recorded. They are never inferred from 50/50 expenses or from capital ratios.
7. Equalization uses recognized eligible capital only. While remaining Q-02 posting is pending, the approved starting difference is labeled separately from posted recognized capital. Approved Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean the currently identified initial amounts are already posted. Dual approval does not by itself generate a recognition entry. Documentary acceptance does not by itself generate a recognition entry. Approval of a later contribution does not by itself generate a recognition entry. Creation of a new capital concept does not generate a recognition entry. Mere passage of time does not generate a recognition entry. A `REJECTED` concept cannot generate any journal entry. Different initial-capital concepts are not grouped into a single recognition entry. Later contributions keep their own classification.
8. Property equity reporting waits for Q-16 and is not computed as valuation minus mortgage by default.
9. UI and reports must name the layer of every money figure.

## Consequences

- More explicit classification work for users
- Prevents false 50/50 capital, false ownership, and false equalization progress
- Reports need separate widgets/sections rather than one combined owner balance

## Alternatives considered

- One owner “net position” combining cash, expenses, and capital: rejected; not reproducible as a single meaning
- Infer ownership from approved initial eligible capital: rejected; legal share unspecified and capital totals are not title shares
