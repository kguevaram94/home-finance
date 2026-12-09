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

## Backup and restore (proposed until Q-18 answered)

Minimum documentation to produce before go-live:

1. PostgreSQL dump/restore procedure
2. Document volume copy procedure
3. Periodic verification that a restore works on a spare volume
4. Explicit statement that real bank exports and credentials are excluded from git and handled only on the NAS

## Non-goals for this document

- Exact Compose YAML (deferred until implementation approval)
- NAS UI click-path screenshots
- Choosing a specific Traefik/Caddy reverse proxy unless required by Tailscale setup
