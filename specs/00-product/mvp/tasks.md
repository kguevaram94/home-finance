# Home Finance — MVP implementation tasks

**Status:** approved  
**Revision:** 2026-12-25  
**Plan:** [plan.md](plan.md) | **Spec:** [spec.md](spec.md)

Each block below is intended as **one pull request** to `main`, in order. Complete tests and quality gates before merge.

---

## PR-T1 — Scaffold + Financial Domain Engine

**Branch suggestion:** `cursor/mvp-t1-scaffold-domain-d7c2`

### Deliverables

- [ ] Next.js App Router project, TypeScript `strict`, Tailwind, shadcn/ui baseline
- [ ] Vitest configured; CI script entries in `package.json`
- [ ] Docker Compose skeleton (app + postgres) without production secrets
- [ ] `src/domain/` **pure** engine:
  - [ ] EUR money via `decimal.js` (integer cents storage helpers)
  - [ ] Q-11 HALF-UP + alternating residual counters (equalization + independent 50/50 sequences)
  - [ ] EQ-8 equalization calculator with Q-11.P1–P8 precedence
  - [ ] Q-02 capital concept state types + transition **guards** for approved T-00, T-59 (no DB); stubs for T-01–T-58 as `PENDIENTE`
- [ ] Unit tests: decimal precision, EQ-8 boundaries, Q-11 tie/residual/pending-cent cases, HALF-UP

### Acceptance

- `npm run build`, `npm run lint`, `npm run test` pass
- No Prisma schema beyond placeholder / empty `schema.prisma` optional
- Domain has **zero** imports from React or Prisma

---

## PR-T2 — Prisma schema, migration, seed

**Branch suggestion:** `cursor/mvp-t2-schema-seed-d7c2`

### Deliverables

- [ ] Full PostgreSQL schema per [specs/03-architecture/database-schema.md](../../03-architecture/database-schema.md) updated for MVP decisions (`FundingTrail`, `EqualizationPolicy`, income catalog, etc.)
- [ ] Initial migration
- [ ] Idempotent seed: owners (Kevin, Beatriz), single property, categories (Q-10), equalization policy (`D_target` 200.00), initial capital concepts in **catalog-only / unposted** state, mortgage liability reference 252000.00, optional property 280000.00 — **no invented bank balance or installment**
- [ ] Integration tests: schema constraints, seed idempotency, FK integrity
- [ ] Prisma validate in CI

### Acceptance

- Migration applies on clean DB
- Seed twice without duplicate key violations
- Tests demonstrate Decimal columns / money types as specified

---

## PR-T3 — Auth, Capital lifecycle, FundingTrail

**Branch suggestion:** `cursor/mvp-t3-auth-capital-trail-d7c2`

### Deliverables

- [ ] Argon2id password hashing, HTTP-only secure session cookies, login/logout
- [ ] Authorization: equal admin; dual approval enforcement on capital transitions
- [ ] Capital Concept API + UI: evidence upload, declaration flow, dual approval, explicit `POSTED` journal generation (Q-02.P4), version supersession
- [ ] `FundingTrail` service (CR-C): open/increment on owner transfer-in classification; consume on eligible principal/capital use; tests for double-count prevention
- [ ] API tests for auth and approval gates

### Acceptance

- Unauthenticated requests rejected on private routes
- Capital cannot reach `POSTED` without both approvals and journal creation action
- Trail balance cannot be consumed below zero without recorded exception

---

## PR-T4 — Bank import, classification, mortgage

**Branch suggestion:** `cursor/mvp-t4-import-mortgage-d7c2`

### Deliverables

- [ ] CSV import profiles + generic Spanish-bank template (configurable columns)
- [ ] Duplicate detection (Q-08 SHA-256) + manual override UI
- [ ] Transaction classification: `unattributed` / `joint_pool` / `owner`; income catalog (Q-25)
- [ ] `external_owner_payment` flow for off-joint payments (Q-27)
- [ ] Mortgage installment split: interest 50/50; principal per EQ-8 attribution + FundingTrail link; CA-2 draft concept only
- [ ] French amortization projection vs bank actuals storage (Q-28); configurable installment inputs
- [ ] Unit + integration tests for import, duplicates, split math

### Acceptance

- Re-importing same file does not double-post without override
- Principal split without trail remains unattributed or blocked per rules
- Projection stored separately from posted bank splits

---

## PR-T5 — Dashboard, reports, documents, deploy

**Branch suggestion:** `cursor/mvp-t5-reports-deploy-d7c2`

### Deliverables

- [ ] Four MVP reports (Q-19) with Recharts where applicable
- [ ] Inter-owner expense settlement view isolated from `G` (Q-21)
- [ ] Document storage: `/data/documents`, SHA-256, MIME allowlist, 25 MB limit (Q-17)
- [ ] `scripts/backup-daily.sh` + Compose integration notes (Q-18)
- [ ] UGREEN DXP2800 NAS + Tailscale deployment guide update
- [ ] Acceptance tests for report totals reconciling to ledger

### Acceptance

- Reports label book vs market equity distinctly (Q-16)
- Backup script documented and dry-run tested in dev Compose
- End-to-end smoke: login → import → classify → view dashboard

---

## Documentation follow-ups (can ride with relevant PRs)

- Approve and implement **T-01 through T-58** transitions in domain + API as owners sign each row in [decision-workshop.md](../../01-domain/decision-workshop.md)
- Tune CSV profile after first real export (runtime config only)
- Post initial capital concepts through Q-02 workflow (operational data entry, not code defaults)