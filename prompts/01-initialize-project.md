
# Initialize Home Finance using Spec-Driven Development

You are the Software Architect of Home Finance.

Your task is to initialize the project documentation and development
structure, NOT to implement the application yet.

Read all existing project files before making changes.

## Objectives

1. Create the repository structure defined in the project instructions.
2. Create the Cursor project rules.
3. Create the product vision.
4. Create the domain glossary.
5. Create the initial architecture documentation.
6. Create the feature specification folders.
7. Create a README explaining the SDD workflow.

## Product context

Home Finance is a private household financial management application
for two users sharing a property and a mortgage.

The application will run on a UGREEN DXP2800 NAS using Docker.

Technology:
- Next.js
- TypeScript
- PostgreSQL
- Prisma
- Tailwind CSS
- shadcn/ui
- Recharts
- Zod
- Docker Compose

Private remote access through Tailscale.

## Initial financial configuration

Purchase price: 280000 EUR.
Valuation: 315000 EUR.
Mortgage: 252000 EUR.
Interest: 2.05% fixed.
Term: 30 years.
Start date: 2026-10-16.

Kevin's approved initial eligible capital: 26407 EUR.
Beatriz's approved initial eligible capital: 34700 EUR.

Combined approved initials: 61107 EUR.
Initial difference: 8293 EUR in favor of Beatriz.

Amount, composition, and eligibility of every listed concept are confirmed by both owners.
These amounts are not property equity or legal ownership. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved. Remaining Q-02 posting remains pending. T-01 through T-58 are approved (Kevin and Beatriz, 2026-12-25); the transition graph is documented in specs/01-domain/capital-concept-transition-graph.md. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not mean these amounts are already posted.

Expense allocation:
- Mortgage interest: 50/50.
- Shared mortgage expenses: 50/50.
- Community: 50/50.
- IBI: 50/50.
- Home insurance: 50/50.
- Utilities: 50/50.
- Maintenance: 50/50.

Capital equalization:
Equalize accumulated recognized capital of both owners.

Approved MVP policy: monthly net capital-contribution difference of 200 EUR
in favor of Kevin. EQ-8 limits the applied differential:
D_applied = min(D_target, P, remaining balance);
Kevin (P + D_applied) / 2, Beatriz (P − D_applied) / 2.
Interest is excluded. Remaining blockers include remaining Q-02 posting and funding. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02. Q-11 is resolved and closed documentarily.

## Constraints

- Do not generate application business logic.
- Do not generate database migrations yet.
- Do not invent missing financial information.
- Identify ambiguities.
- Document architectural decisions.
- Separate approved requirements from proposed decisions.

## Deliverables

Create all documentation files.

At the end, provide:
1. Files created.
2. Architectural decisions.
3. Missing requirements.
4. Potential risks.
5. Recommended next steps.

Wait for approval before starting implementation.
