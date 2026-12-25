# ADR-0005: Application authentication model

- Status: **proposed**
- Date: 2026-12-09

## Context

Access is private via Tailscale, but architecture rules still require authenticating private endpoints and authorizing by user and resource. Tailscale alone does not identify which co-owner performed a classification or approval.

## Decision options (none selected yet)

| Option | Summary | Trade-off |
|--------|---------|-----------|
| A | Tailscale network trust only; single shared app session | Simplest; weak per-user audit |
| B | Local username/password or passkey for Kevin and Beatriz | Clear attribution; credential management on NAS |
| C | OIDC via a self-hosted IdP | Strongest; heaviest ops |

**Recommendation (proposed, not approved):** Option B for MVP — two local users with passkeys or strong passwords, sessions server-side, all mutations attributed to a user id.

## Consequences if Option B is accepted

- Audit log can name the acting owner
- Authorization can distinguish equal-admin vs approval workflows (Q-15)
- Secrets/password hashes stored in PostgreSQL; bootstrap process needed

## Blocked by

Open questions Q-13, Q-14, Q-15.
