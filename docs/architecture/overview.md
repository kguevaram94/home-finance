# Architecture Overview

Status: **proposed** high-level design aligned with approved stack direction in `.cursor/rules/architecture.mdc`. No application code yet.

## Style

**Modular monolith** delivered as a single deployable Next.js application with a PostgreSQL database.

Layers:

| Layer | Responsibility | Location |
|-------|----------------|----------|
| Domain | Entities, money types, financial invariants, pure calculations | `src/domain` |
| Application | Use cases, orchestration, transaction boundaries | `src/application` |
| Infrastructure | Prisma, CSV import adapters, document storage, auth adapters | `src/infrastructure` |
| Presentation | App Router pages, forms, charts | `src/presentation` (or Next.js `app/` once scaffolded) |

Business calculations must not live in React components. Presentation calls application use cases; use cases call domain services and infrastructure ports.

## System context

```text
[Owner devices]
      |
      | Tailscale (private network)
      v
[UGREEN DXP2800]
  ├── Next.js app (Home Finance)
  ├── PostgreSQL (source of truth)
  └── Document volume (persistent)
```

PostgreSQL is not exposed publicly. Access to the app is private through Tailscale.

## Core financial design constraints

1. PostgreSQL is the source of truth for balances.
2. Money uses Decimal values with explicit currency precision.
3. Every balance is reproducible from ledger/journal entries.
4. Posted financial operations run inside database transactions.
5. Audit history is preserved; reconciled rows are not deleted.
6. Client-submitted totals are never trusted; server recomputes.

## Intended bounded contexts (logical modules)

Not separate deployables; module boundaries inside the monolith:

1. Identity & access
2. Owners & property configuration
3. Bank accounts & ledger
4. Bank import & reconciliation
5. Expense allocation
6. Mortgage amortization & extraordinary repayments
7. Capital contributions & equalization
8. Documents
9. Reporting

Each maps to a folder under `specs/02-features/`.

Domain entities, seven financial layers, journals, capital, and equalization rules: [`specs/01-domain/`](../../specs/01-domain/).  
Logical schema (no Prisma yet): [`specs/03-architecture/database-schema.md`](../../specs/03-architecture/database-schema.md).

## API principles

- Validate inputs with Zod.
- Authenticate every private endpoint (exact mechanism TBD — ADR-0005).
- Authorize by user and resource.
- Return consistent error structures.
- Prefer server actions / route handlers within the monolith rather than a separate API service for MVP.

## Testing architecture

| Kind | Focus |
|------|-------|
| Unit | Domain math: Decimal, amortization, allocation, equalization |
| Integration | Prisma repositories, transactions, import persistence |
| API | Authz, validation, error contracts |
| Acceptance | Documented scenarios from feature specs |

## What is deliberately deferred

- Prisma schema and migrations
- Concrete Next.js app scaffold
- Choice of Decimal library (e.g. `decimal.js` vs Prisma `Decimal`) — to be fixed in an ADR before coding money types
- CI pipeline details
