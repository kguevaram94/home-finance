# Potential Risks

Documented during project initialization. Mitigation is process/spec work unless noted.

| ID | Risk | Impact | Mitigation |
|----|------|--------|------------|
| R-01 | Equalization execution coded before remaining blockers are answered | Incorrect capital balances between owners | MVP 200.00 EUR policy, EQ-8, and Q-11.P1 through Q-11.P10 are approved; Q-11 is resolved and closed documentarily; Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02; T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md; keep execution blocked on remaining Q-02 posting and funding; require worked examples in `spec.md` |
| R-02 | Treating approved initial eligible capital as property equity or legal ownership | Distorts reports and title | Keep capital, equity, and ownership separate; remaining Q-02 posting is still required before journal capital. Approved Q-02.P1: eligibility does not imply accounting recognition. Approved Q-02.P2: dual approval does not automatically generate a recognition entry. Approved Q-02.P3: a `REJECTED` concept cannot generate any journal entry. Approved Q-02.P4: recognition uses one journal entry per initial-capital concept. Approved Q-02.P5: documentary acceptance does not replace express approval by both owners and does not automatically generate a recognition entry. Approved Q-02.P6: later contributions keep their own classification and are never recorded as initial capital. Approved Q-02.P7: candidate review-status transitions are not approved by that principle. Approved T-00 and T-59 do not post capital. Remaining candidate transitions T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md and must not be treated as approved posting paths |
| R-03 | Inferring funding owner from joint account | Wrong eligible capital attribution | ADR-0006; fundingMode on TransactionSplit; domain capital-attribution spec |
| R-04 | Floating-point or implicit `number` money math | Rounding drift in mortgage/allocation | Approved Q-11.P3 requires Decimal internal calculations and whole-cent official accounting. Approved Q-11.P10 selects HALF-UP as the general rounding mode. ADR-0002; lint/tests forbidding unsafe coercion |
| R-05 | Retroactive overwrite of allocation rules | Historical reports become non-reproducible | Version rules by effective date; immutable history |
| R-06 | Deleting reconciled transactions | Lost audit trail | Soft-correct via reversals only |
| R-07 | Committing real bank exports or documents | Privacy/security incident | `.gitignore` patterns; constitution prohibition |
| R-08 | Public exposure of PostgreSQL on NAS | Data breach | Compose internal network only; Tailscale for app |
| R-09 | Ambiguous mortgage schedule assumptions | Wrong amortization tables | Block mortgage feature on Q-09 |
| R-10 | Tailscale-only access without user identity | Weak audit of who changed classifications | Resolve ADR-0005 before mutation-heavy features |
| R-11 | Unverified migrations on NAS | Corrupt financial source of truth | No unverified migrations; backup before migrate |
| R-12 | Scope creep into personal finance beyond the home | Diluted domain model | Keep MVP bounded to property/household scope in vision |
| R-13 | Invented mortgage installment amounts used as fixtures | Wrong amortization, interest, principal, and capital figures | Leave monthly payment unknown until Q-09; bank advice is the cash fact |
| R-14 | Double recognition of capital on transfer-in and principal payment | Inflated owner capital and false equalization progress | ADR-0010; Q-22/Q-23; FundingTrail if CR-C approved |
| R-15 | Inferring legal ownership from 50/50 expenses or approved initial capital | Misstated title and equalization target | Keep legalSharePercent null until Q-04 |
| R-16 | Collapsing the seven financial layers into one owner “balance” | Users act on the wrong number | ADR-0009; labeled reports |
| R-17 | Applying `(P − 200) / 2` when `P < 200` | Negative capital attribution | EQ-8 approved: use `D_applied = min(D_target, P, G)`; never post negative capital; keep any unapplied remainder pending |
| R-18 | Treating the 200 EUR difference as +200 Kevin and −200 Beatriz, or as a change to the installment | 400 EUR gap movement or wrong mortgage cash | Document net 200 EUR difference; installment and interest unchanged |
| R-19 | Storing 42 months as a fixed equalization duration | Wrong last-period differential after other capital events | Recalculate remaining balance each period; last period limited to actual remainder |
| R-20 | Including mortgage interest in the monthly capital split | Interest would create capital | Interest remains an expense and is excluded from `P` |
