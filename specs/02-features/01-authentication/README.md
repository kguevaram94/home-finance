# Feature: Authentication

- Status: **draft / blocked**
- Spec: not written yet

## Purpose

Identify which co-owner is acting and protect private endpoints.

## Known approved constraints

- Private remote access via Tailscale
- Authenticate every private endpoint; authorize by user and resource
- Two users: Kevin and Beatriz

## Blockers

- Q-13 Beatriz login identity
- Q-14 Tailscale-only vs app-level auth
- Q-15 Admin equality vs approval workflow
- ADR-0005 not accepted

## Next step

Answer Q-13–Q-15, accept or revise ADR-0005, then write `spec.md`.
