# Architecture Decision Records

ADRs capture decisions that affect structure, financial integrity, or operations.

## Status meanings

| Status | Meaning |
|--------|---------|
| accepted | Approved; implementers must follow |
| proposed | Awaiting product/architecture approval |
| superseded | Replaced by a later ADR |

## Index

| ADR | Title | Status |
|-----|-------|--------|
| [ADR-0001](ADR-0001-modular-monolith.md) | Modular monolith with layered boundaries | proposed |
| [ADR-0002](ADR-0002-decimal-money.md) | Decimal money arithmetic | proposed architecture; Q-11.P3 Decimal calculations and whole-cent official accounting approved; Q-11.P4 period traceability approved; Q-11.P5 last-cent inversion rule approved; Q-11.P6 alternating residual-cent assignment approved; Q-11.P7 equally close cent-pair tie resolution approved; Q-11.P8 treatment of pending 0.01 EUR differentials approved; Q-11.P9 residuals in 50/50 splits approved; Q-11.P10 HALF-UP as the general rounding mode approved; Q-11 resolved and closed documentarily |
| [ADR-0003](ADR-0003-ledger-journal.md) | Auditable balanced ledger/journal | proposed |
| [ADR-0004](ADR-0004-docker-compose-nas.md) | Docker Compose on NAS + Tailscale | proposed (host/access approved) |
| [ADR-0005](ADR-0005-authentication.md) | Application authentication model | proposed |
| [ADR-0006](ADR-0006-funding-attribution.md) | Explicit funding attribution | proposed |
| [ADR-0007](ADR-0007-equalization-policy-catalog.md) | Equalization policy — approved monthly net difference, catalog retained | proposed architecture; MVP mechanism, EQ-8, and Q-11.P1 through Q-11.P10 approved; Q-11 resolved and closed documentarily |
| [ADR-0008](ADR-0008-historical-immutability.md) | Historical immutability and effective-dated rules | proposed; Q-11.P4 through Q-11.P10 historical figures stay attached to the stored rounding-policy version; Q-11 resolved and closed documentarily; Q-02.P2 history rules, Q-02.P3 new-version history, Q-02.P4 per-concept recognition-entry isolation, Q-02.P5 supporting-document review traceability, Q-02.P6 later-contribution history, Q-02.P7 transition-graph principles, T-00 creation history, and T-59 permanence recorded |
| [ADR-0009](ADR-0009-financial-layers.md) | Seven financial layers remain distinct | proposed |
| [ADR-0010](ADR-0010-capital-recognition-timing.md) | Capital recognition timing and funding trail | proposed / undecided; Q-02.P1 approved for initial-capital evidence and dual approval; Q-02.P2 approved for the review-status catalog; Q-02.P3 approved for withheld or refused approval; Q-02.P4 approved for one recognition entry per initial-capital concept; Q-02.P5 approved for supporting-document acceptance criteria; Q-02.P6 approved for applying those rules to later, non-initial capital contributions; Q-02.P7 approved for the principles of the transition graph; T-00 approved for creation of a capital concept; T-59 approved for permanence in `PENDING_APPROVAL`; T-01 through T-58 (approved 2026-12-25) are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md; Q-02 remains open |

Use [specs/templates/adr.md](../../../specs/templates/adr.md) for new ADRs.

Domain model: [specs/01-domain/](../../../specs/01-domain/).  
Logical schema: [specs/03-architecture/database-schema.md](../../../specs/03-architecture/database-schema.md).
