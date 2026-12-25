# Deployment Architecture

Status: **proposed** operational design for the approved target host.

## Target environment

| Item | Value | Status |
|------|-------|--------|
| Host | UGREEN DXP2800 NAS | approved |
| Runtime | Docker Compose | approved |
| Database | PostgreSQL in Compose, persistent volume | approved |
| Documents | Persistent volume under app storage mount | approved |
| Remote access | Tailscale | approved |
| Public PostgreSQL | Forbidden | approved |

## Proposed Compose services

1. `app` — Next.js production image
2. `db` — PostgreSQL with named volume
3. Optional later: `backup` job or documented host-side backup scripts

## Persistence

- PostgreSQL data directory on a NAS volume that is included in backup policy (Q-18).
- Document files on a separate persistent volume (`storage/documents` mount).
- Secrets via environment files that are never committed (`.env` gitignored).

## Network

- App published only on Tailscale interface / private network as configured on the NAS.
- Database port bound to internal Docker network only.
- Health checks on app and database containers; restart policies enabled.

## Backup and restore (approved Q-18, 2026-12-25)

| Target | Value |
|--------|-------|
| RPO | 24 hours |
| RTO | 2 hours |

Minimum before go-live:

1. Automated daily `pg_dump` and `/data/documents` archive (see `scripts/backup-daily.sh` in PR-T5)
2. Documented restore drill on a spare volume
3. Real bank exports and credentials excluded from git; handled only on the NAS

## Document storage (approved Q-17)

| Constraint | Value |
|------------|--------|
| Path | `/data/documents` on NAS volume |
| Checksum | SHA-256 per stored file |
| Max size | 25 MB per file |
| MIME allowlist | `application/pdf`, `image/jpeg`, `image/png`, `image/webp`, `text/csv` |

## Non-goals for this document

- Exact Compose YAML (deferred until implementation approval)
- NAS UI click-path screenshots
- Choosing a specific Traefik/Caddy reverse proxy unless required by Tailscale setup
