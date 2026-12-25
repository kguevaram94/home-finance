# Home Finance — MVP implementation plan

**Status:** approved  
**Revision:** 2026-12-25  
**Spec:** [spec.md](spec.md)

## 1. Goal

Deliver a deployable MVP on the NAS that implements the approved financial domain with auditable ledger behavior, explicit funding, dual-approved capital recognition, and the four required reports—without violating historical immutability or inventing runtime bank data.

## 2. Architecture summary

```text
presentation/     Next.js App Router, shadcn/ui, Recharts
application/      Use cases, orchestration, authorization guards
domain/           Pure financial engine (Decimal, EQ-8, Q-11, Q-02 state helpers)
infrastructure/   Prisma, CSV import, document storage, sessions
```

PostgreSQL holds ledger, trails, policies, and audit. Documents on `/data/documents`. Private access via Tailscale; app sessions via Argon2id + cookies.

See [docs/architecture/overview.md](../../../docs/architecture/overview.md) and ADRs under [docs/architecture/decisions/](../../../docs/architecture/decisions/).

## 3. Dependency order

```mermaid
flowchart TD
  T1[PR-T1 Scaffold + Domain Engine]
  T2[PR-T2 Schema + Seed + Integration tests]
  T3[PR-T3 Auth + Capital + FundingTrail]
  T4[PR-T4 Import + Classification + Mortgage]
  T5[PR-T5 Reports + Docs + Deploy guide]
  T1 --> T2
  T2 --> T3
  T3 --> T4
  T4 --> T5
```

**PR-T1** must land first: no database-dependent feature work without the domain invariants tested in isolation.

## 4. Layer responsibilities

| Layer | MVP deliverables |
|-------|-------------------|
| **Domain** | Money type (EUR cents), HALF-UP, EQ-8 calculator, equalization period metadata (Q-11.P4), 50/50 residual counters (Q-11.P9), French amortization projector (inputs from config), duplicate hash (Q-08), income catalog enums |
| **Application** | Capital concept workflow services (respect Q-02.P2 states; gate on T-01–T-58 as approved), FundingTrail consume/open, installment split orchestration, equalization period posting, expense settlement aggregation |
| **Infrastructure** | Prisma repositories, Argon2id sessions, CSV profile parser, file storage with checksum + MIME gate |
| **Presentation** | Auth screens, classification UI, capital review/approval, dashboards and four reports |

## 5. Configuration boundary

All unknown operational values live in **seed config**, **environment**, or **admin setup UI**, not constants in UI components:

| Config key (illustrative) | Source |
|---------------------------|--------|
| `MORTGAGE_ANNUAL_RATE`, `MORTGAGE_TERM_MONTHS`, `MORTGAGE_START_DATE` | Declared contract (seed) |
| `MORTGAGE_PAYMENT_DAY`, `MORTGAGE_FIRST_INSTALLMENT_DATE`, `MORTGAGE_MONTHLY_PAYMENT` | Runtime / bank advice |
| `JOINT_BANK_OPENING_BALANCE` | Bank statement at go-live |
| `OWNER_*_EMAIL`, `OWNER_*_PASSWORD_HASH` | Environment / bootstrap |
| `CSV_IMPORT_PROFILE_*` | DB or config file after first export sample |

## 6. Testing strategy

Per [.cursor/rules/testing.mdc](../../../.cursor/rules/testing.mdc):

- **Unit:** Domain engine (precision, EQ-8, Q-11 edge cases, amortization, duplicate hash).
- **Integration:** Prisma transactions for trail consume + journal balance, import idempotency, capital state transitions.
- **API:** Authenticated routes, Zod rejection paths, dual-approval enforcement.
- **Acceptance:** Scenarios in [specs/01-domain/examples-and-edge-cases.md](../../01-domain/examples-and-edge-cases.md) and MVP report definitions.

## 7. Deployment

Document in PR-T5:

- Compose file with app, db, volumes for postgres and `/data/documents`
- Tailscale exposure pattern for NAS
- `scripts/backup-daily.sh` (pg_dump + document archive)
- Restore drill aligned to RPO 24h / RTO 2h (Q-18)

## 8. Out of scope for MVP

- Multi-property UI
- Multi-currency
- Full personal bank account sync
- Auto-posting capital on mortgage payment without Q-02 workflow
- Bilateral approval of each T-01–T-58 transition (parallel doc/implementation track)

## 9. Next step

Execute [tasks.md](tasks.md) sequentially as five pull requests after this documentation PR merges.