# ADR-0005: Application authentication model

- Status: **accepted**
- Date: 2026-12-09
- Accepted: **2026-12-25** (closes **Q-14**; refines Option B under [Kevin delegation](../../decisions/2026-12-25-mvp-defaults-delegation.md))

## Context

Access is private via Tailscale, but architecture rules require authenticating private endpoints and authorizing by user and resource. Tailscale alone does not identify which co-owner performed a classification or approval.

## Decision

MVP uses **Tailscale private network access** plus **application-level authentication**:

- Two local users (Kevin, Beatriz); emails configured via environment at deploy (**Q-13**).
- Passwords hashed with **Argon2id**; stored in PostgreSQL.
- Sessions via **HTTP-only, Secure** cookies (server-side session store or signed session token with rotation policy documented at implementation).
- Every mutation and approval records the acting `userId`.

OIDC and Tailscale-only shared sessions are out of scope for MVP.

## Consequences

- Audit log can name the acting owner.
- Dual approval (Q-15) can require distinct user ids for Kevin and Beatriz.
- Bootstrap/seeding must create owner rows without committing real passwords to git.

## Related

- **Q-15:** Both owners equal admins; dual approval enforced for capital recognition.