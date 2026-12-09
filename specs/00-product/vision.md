
# Home Finance - Product Vision

## Purpose

Build a private web application to manage the complete financial
history of a jointly owned home.

The application acts as an independent accounting replica of the
joint bank account, adding individual ownership contribution tracking.

## Users

Two household members:

- Kevin.
- Partner.

Both users can access the application from desktop and mobile.

## Main objectives

1. Record every income and expense.
2. Import bank statements using CSV.
3. Reconcile imported movements.
4. Allocate expenses using configurable rules.
5. Separate expenses from property capital contributions.
6. Track mortgage principal and interest.
7. Register extraordinary mortgage repayments.
8. Track individual capital contributions.
9. Equalize initial contribution differences.
10. Preserve a complete audit history.
11. Store supporting documents.
12. Generate financial reports.

## Initial property

Purchase price: 280000 EUR.
Valuation: 315000 EUR.
Mortgage: 252000 EUR.
Interest: 2.05% fixed.
Term: 30 years.
Start date: 2026-10-16.

## Initial contributions

Kevin: 23267 EUR.
Partner: 43267 EUR.

Difference: 20000 EUR in favor of Partner.

Documentary reconciliation is pending.

## Key principle

The application must always distinguish:

- Bank balance.
- Household expenses.
- Individual financial contributions.
- Mortgage principal repayment.
- Property equity.
- Internal equalization balance.

These values must never be treated as interchangeable.

## Deployment

Self-hosted on UGREEN DXP2800 using Docker Compose.

Private remote access through Tailscale.
