# Home Finance

Private household financial management for two property co-owners.

This repository follows **Spec-Driven Development (SDD)**. Specifications are the source of truth. Code is written only after the relevant specification is approved.

## Current status

**MVP specification approved (2026-12-25).** Remaining SDD business-rule gaps are closed under [docs/decisions/2026-12-25-mvp-defaults-delegation.md](docs/decisions/2026-12-25-mvp-defaults-delegation.md). Implementation starts with [specs/00-product/mvp/tasks.md](specs/00-product/mvp/tasks.md) **PR-T1** after the docs PR merges.

Application code and migrations are not in this repository phase yet. Capital transition graph **T-01 through T-58** is approved; operational posting of initial concepts is not.

| MVP artifact | Path |
|--------------|------|
| Specification | [specs/00-product/mvp/spec.md](specs/00-product/mvp/spec.md) |
| Plan | [specs/00-product/mvp/plan.md](specs/00-product/mvp/plan.md) |
| Tasks | [specs/00-product/mvp/tasks.md](specs/00-product/mvp/tasks.md) |

Domain specs: [specs/01-domain/](specs/01-domain/). Decision log: [specs/01-domain/unresolved-decisions.md](specs/01-domain/unresolved-decisions.md).

## Product summary

Home Finance tracks:

- Joint bank account movements
- Shared household expenses and configurable allocation
- Mortgage principal and interest
- Extraordinary repayments
- Individual capital contributions
- Capital equalization between owners
- Supporting documents and financial reports

Deployment target: UGREEN DXP2800 NAS via Docker Compose, with private remote access through Tailscale.

See [specs/00-product/vision.md](specs/00-product/vision.md).

## Repository layout

```text
.cursor/rules/          Cursor project rules (always-on conventions)
docs/
  architecture/         Architecture overview, deployment, ADRs
  open-questions.md     Ambiguities requiring decisions
specs/
  00-product/           Vision, glossary, product principles
  01-architecture/      Architecture index for SDD navigation
  02-features/          One folder per feature (spec before code)
  templates/            Spec and ADR templates
src/
  domain/               Financial entities and rules (empty until approved)
  application/          Use cases / orchestration
  infrastructure/       Database, imports, storage adapters
  presentation/         Next.js UI
tests/                  Unit, integration, acceptance
docker/                 Compose and NAS deployment assets
prisma/                 Schema and migrations (not created yet)
storage/documents/      Document storage mount point (gitignored contents)
scripts/                Operational scripts
```

## Spec-Driven Development workflow

For every feature:

1. **Read** the product vision, glossary, and the feature folder under `specs/02-features/`.
2. **Clarify** missing or ambiguous requirements. Record them in `docs/open-questions.md` or in the feature spec.
3. **Specify** behavior in `spec.md` using [specs/templates/feature-spec.md](specs/templates/feature-spec.md).
4. **Plan** implementation only after the spec is approved (`plan.md`).
5. **Task** the work into an explicit checklist (`tasks.md`).
6. **Wait for approval** before writing application code.
7. **Implement** one task at a time.
8. **Test** with unit, integration, and acceptance coverage as required by `.cursor/rules/testing.mdc`.
9. **Verify** acceptance criteria and update documentation.

### Status labels used in specs

| Status | Meaning |
|--------|---------|
| `approved` | Requirement or decision accepted; safe to implement against |
| `proposed` | Architectural or product proposal awaiting approval |
| `draft` | Incomplete feature specification |
| `blocked` | Cannot proceed until open questions are resolved |

Never implement undocumented business rules. Never invent financial data. Never silently change an approved specification.

## Cursor rules

| Rule | Purpose |
|------|---------|
| `.cursor/rules/project.mdc` | Project constitution and SDD workflow |
| `.cursor/rules/architecture.mdc` | Stack and modular monolith conventions |
| `.cursor/rules/financial-domain.mdc` | Financial invariants and provisional numbers |
| `.cursor/rules/testing.mdc` | Required automated test coverage |

## Key documents

| Document | Description |
|----------|-------------|
| [Product vision](specs/00-product/vision.md) | Purpose, users, objectives |
| [Domain glossary](specs/00-product/glossary.md) | Canonical financial vocabulary |
| [Product principles](specs/00-product/principles.md) | Approved vs proposed product rules |
| [Architecture overview](docs/architecture/overview.md) | Modular monolith design |
| [Architecture decisions](docs/architecture/decisions/) | ADRs |
| [Open questions](docs/open-questions.md) | Missing requirements |
| [Risks](docs/risks.md) | Initialization risk register |

## Technology (approved stack direction)

- Next.js (App Router), TypeScript strict
- PostgreSQL, Prisma
- Tailwind CSS, shadcn/ui, Recharts
- Zod
- Docker Compose

Monetary values must use Decimal arithmetic. JavaScript floating-point must never be used for money.

## Getting started (documentation phase)

1. Read the product vision and glossary.
2. Review architectural decisions and open questions.
3. Choose the next feature folder under `specs/02-features/`.
4. Complete and approve its `spec.md` before any implementation work.

## Explicitly out of scope right now

- Application business logic
- Prisma schema and migrations
- Docker runtime configuration with real secrets
- Import of real bank statements or personal documents
