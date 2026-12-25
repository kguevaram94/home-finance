
# Home Finance Release Audit

Act as a release engineer and security auditor.

Prepare Home Finance for deployment on UGREEN DXP2800.

## Validate

- Production build.
- Docker Compose.
- PostgreSQL persistence.
- Prisma migrations.
- Environment variables.
- Authentication.
- Authorization.
- Network exposure.
- Tailscale access.
- Backup automation.
- Restore procedure.
- Application logs.
- Database health checks.
- Document storage.
- Data integrity.

## Security requirements

- Never expose PostgreSQL publicly.
- Never commit secrets.
- Do not expose application ports to the public Internet.
- Require authenticated access.
- Restrict document access to authorized users.
- Protect backups.
- Verify database restoration.

## Financial integrity

- Verify all financial invariants.
- Run the complete test suite.
- Verify mortgage calculation scenarios.
- Verify equalization scenarios.
- Verify transaction reconciliation.

## Deliver

Create:
- Deployment checklist.
- Production environment example.
- Docker Compose production configuration.
- Backup procedure.
- Restore procedure.
- Release audit report.

Do not deploy automatically.
Wait for explicit approval.
