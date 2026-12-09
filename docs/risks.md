# Potential Risks

Documented during project initialization. Mitigation is process/spec work unless noted.

| ID | Risk | Impact | Mitigation |
|----|------|--------|------------|
| R-01 | Equalization policy coded before approval | Incorrect capital balances between owners | Keep feature blocked; require worked examples in `spec.md` |
| R-02 | Treating declared initial contributions as recognized equity | Distorts equalization and reports | Enforce documentary reconciliation gate |
| R-03 | Inferring funding owner from joint account | Wrong eligible capital attribution | Require explicit funding attribution on postings |
| R-04 | Floating-point or implicit `number` money math | Rounding drift in mortgage/allocation | ADR-0002; lint/tests forbidding unsafe coercion |
| R-05 | Retroactive overwrite of allocation rules | Historical reports become non-reproducible | Version rules by effective date; immutable history |
| R-06 | Deleting reconciled transactions | Lost audit trail | Soft-correct via reversals only |
| R-07 | Committing real bank exports or documents | Privacy/security incident | `.gitignore` patterns; constitution prohibition |
| R-08 | Public exposure of PostgreSQL on NAS | Data breach | Compose internal network only; Tailscale for app |
| R-09 | Ambiguous mortgage schedule assumptions | Wrong amortization tables | Block mortgage feature on Q-09 |
| R-10 | Tailscale-only access without user identity | Weak audit of who changed classifications | Resolve ADR-0005 before mutation-heavy features |
| R-11 | Unverified migrations on NAS | Corrupt financial source of truth | No unverified migrations; backup before migrate |
| R-12 | Scope creep into personal finance beyond the home | Diluted domain model | Keep MVP bounded to property/household scope in vision |
