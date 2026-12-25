import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const schemaPath = resolve(process.cwd(), "prisma/schema.prisma");
const schema = readFileSync(schemaPath, "utf8");

describe("prisma/schema.prisma invariants", () => {
  it("uses Decimal for money fields, never Float", () => {
    expect(schema).not.toMatch(/\bFloat\b/);
    expect(schema.match(/@db\.Decimal\(14,\s*2\)/g)?.length).toBeGreaterThan(10);
    expect(schema).toMatch(/annualInterestRate\s+Decimal\s+@db\.Decimal\(10,\s*6\)/);
  });

  it("defines Q-02 review statuses", () => {
    for (const status of [
      "DRAFT",
      "PENDING_EVIDENCE",
      "PENDING_APPROVAL",
      "PARTIALLY_APPROVED",
      "REJECTED",
      "APPROVED",
      "POSTED",
      "SUPERSEDED",
    ]) {
      expect(schema).toContain(status);
    }
  });

  it("defines core MVP models", () => {
    for (const model of [
      "model User",
      "model Property",
      "model Account",
      "model JournalEntry",
      "model JournalLine",
      "model CapitalConcept",
      "model FundingTrail",
      "model FundingTrailAllocation",
      "model EqualizationPolicy",
      "model ResidualSequenceState",
      "model MortgageLoan",
      "model MortgageInstallmentProjection",
      "model MortgageInstallmentActual",
      "model ExtraordinaryRepayment",
      "model BankImportProfile",
      "model BankImportBatch",
      "model BankTransaction",
      "model ExpenseCategory",
      "model IncomeCategory",
      "model Document",
      "model AuditLog",
    ]) {
      expect(schema).toContain(model);
    }
  });

  it("enforces one recognition journal entry per capital concept", () => {
    expect(schema).toMatch(
      /recognitionJournalEntryId\s+String\?\s+@unique/,
    );
  });
});