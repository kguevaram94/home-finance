# Feature: Bank Import

- Status: **draft / blocked**
- Spec: not written yet

## Purpose

Import bank statements (CSV) into bank movements without duplicating postings.

## Known approved constraints

- CSV import is a product objective
- Duplicate bank imports must be detectable and tested
- Real bank exports must never be committed to git

## Blockers

- Q-05 bank(s) and CSV formats
- Q-08 duplicate-detection key
- Depends on ledger feature

## Next step

Collect a redacted sample format (structure only), answer Q-05/Q-08, then write `spec.md`.
