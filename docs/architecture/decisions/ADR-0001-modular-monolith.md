# ADR-0001: Modular monolith with layered boundaries

- Status: **proposed**
- Date: 2026-12-09

## Context

Home Finance is a private two-user application with strong financial integrity needs. A microservices split would add operational cost on a NAS without clear benefit at this scale.

## Decision

Build a modular monolith:

- Single deployable Next.js application
- Internal layers: Domain, Application, Infrastructure, Presentation
- Logical feature modules aligned with `specs/02-features/`
- Shared PostgreSQL database as source of truth

## Consequences

- Simpler Docker Compose footprint on the DXP2800
- Clear place for Decimal financial rules outside React
- Future extraction of modules remains possible if needed
- Discipline required to keep domain free of framework imports
