# ADR-0004: Docker Compose on NAS with Tailscale access

- Status: **proposed** (deployment target and Tailscale access are approved)
- Date: 2026-12-09

## Context

The application must run privately on a UGREEN DXP2800 for two household users. Public cloud is out of scope.

## Decision

1. Package the app and PostgreSQL with Docker Compose.
2. Persist database and document storage on NAS volumes.
3. Expose the application only on the private Tailscale network path.
4. Do not publish PostgreSQL to the public internet.
5. Include health checks, restart policies, and documented backup/restore before production use.

## Consequences

- Low operational surface area suitable for a home NAS
- Dependency on host Docker and Tailscale configuration
- Backup discipline becomes a product requirement, not an afterthought
