# Feature: Capital Equalization

- Status: **draft / blocked**
- Spec: not written yet

## Purpose

Track the internal equalization balance and apply the approved policy so accumulated recognized capital of Kevin and Beatriz becomes equal.

## Known approved objective

Equalize accumulated recognized capital of both owners.

Approved starting difference: 8293 EUR in favor of Beatriz (`34700 − 26407`).

## Approved MVP policy

Monthly net capital-contribution difference of 200 EUR in favor of Kevin.

- The ordinary pending target is that Kevin’s capital attribution exceeds Beatriz’s by a net 200 EUR.
- This is not Kevin +200 EUR and Beatriz −200 EUR.
- Interest is excluded. The total installment is unchanged.
- If `P` is monthly amortized capital: `D_applied = min(D_target, P)`, and `D_applied` also never exceeds the pending equalization balance. Kevin `(P + D_applied) / 2`, Beatriz `(P − D_applied) / 2`.
- `D_target` starts at 200 EUR. An unapplied remainder stays pending for later periods.
- Last period is limited to the remaining balance. Baseline estimate: 41 months at 200 EUR, then 93 EUR.
- Recalculate the remaining balance each period. Do not store 42 months as a fixed duration.

Catalog and worked examples: [specs/01-domain/equalization.md](../../01-domain/equalization.md), ADR-0007. Recognition timing: ADR-0010. Layer separation: ADR-0009.

## Explicit prohibition

Never assume an automatic 100% or 50% allocation without explicit approval.
Joint-account payments do not automatically create capital (ADR-0006).
Never attribute negative capital. Never invert the gap by overcompensation.

## Blockers

- Remaining Q-02 questions and actual posting of initial recognition. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved and do not close Q-02
- Q-04 / EQ-4 relationship to legal ownership share
- EQ-3 / Q-07 funding of monthly `P` from joint or personal accounts
- EQ-5 / EQ-6 new Beatriz capital during equalization
- Extraordinary-repayment interaction with the monthly difference
- Q-11 rounding of `(P + D_applied) / 2` is approved as Q-11.P1 through Q-11.P10, including HALF-UP as the general rounding mode. Q-11.P1–P8 prevail over HALF-UP for equalization attributions. Q-11 is resolved and closed documentarily. Closing Q-11 does not lift the other blockers in this list.
- Q-09 real monthly `P`
- EQ-7 suggestion posting

## Next step

Resolve remaining blockers, then write `spec.md` with worked numerical examples. Do not implement the formula while funding or remaining Q-02 remain open. EQ-8, Q-11.P1 through Q-11.P10, Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 are approved. Q-11 is resolved and closed documentarily. Closing Q-11 does not authorize execution. Q-02.P1, Q-02.P2, Q-02.P3, Q-02.P4, Q-02.P5, Q-02.P6, Q-02.P7, T-00, and T-59 do not authorize execution.
