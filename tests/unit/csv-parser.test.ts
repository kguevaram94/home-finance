import { describe, expect, it } from "vitest";
import {
  computeTransactionDuplicateHash,
  normalizeDescription,
  parseBankCsv,
} from "@/lib/csv-parser";

describe("csv parser", () => {
  const profile = {
    delimiter: "," as const,
    decimalSeparator: "," as const,
    columnMapping: {
      bookingDate: "fecha",
      valueDate: "fecha_valor",
      amount: "importe",
      description: "concepto",
      reference: "referencia",
    },
  };

  it("parses Spanish CSV with comma decimals", () => {
    const csv = `fecha,fecha_valor,importe,concepto,referencia
01/11/2026,02/11/2026,"1500,50",Pago hipoteca,REF-1`;

    const rows = parseBankCsv(csv, profile);
    expect(rows).toHaveLength(1);
    expect(rows[0]!.amount).toBe("1500.50");
    expect(rows[0]!.bookingDate).toBe("2026-11-01");
  });

  it("normalizes descriptions for duplicate keys", () => {
    expect(normalizeDescription("  Hola   Mundo ")).toBe("hola mundo");
  });
});

describe("Q-08 duplicate hash", () => {
  it("is deterministic for the same normalized inputs", () => {
    const a = computeTransactionDuplicateHash({
      bankAccountId: "11111111-1111-1111-1111-111111111111",
      bookingDate: "2026-12-01",
      amount: "100.00",
      description: " Transfer ",
      reference: "ABC",
    });
    const b = computeTransactionDuplicateHash({
      bankAccountId: "11111111-1111-1111-1111-111111111111",
      bookingDate: "2026-12-01",
      amount: "100.00",
      description: "transfer",
      reference: "abc",
    });
    expect(a).toBe(b);
    expect(a).toMatch(/^[a-f0-9]{64}$/);
  });
});