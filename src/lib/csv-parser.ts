import { createHash } from "node:crypto";

export type BankImportColumnMapping = {
  bookingDate: string;
  valueDate?: string;
  amount: string;
  description?: string;
  reference?: string;
};

export type BankImportProfileConfig = {
  delimiter: "," | ";";
  decimalSeparator: "," | ".";
  dateFormat?: string;
  columnMapping: BankImportColumnMapping;
};

export type ParsedBankCsvRow = {
  rowIndex: number;
  bookingDate: string;
  valueDate: string | null;
  amount: string;
  description: string;
  reference: string;
  raw: Record<string, string>;
};

export class CsvParseError extends Error {
  readonly name = "CsvParseError";
  constructor(
    readonly rowIndex: number,
    message: string,
  ) {
    super(`Fila ${rowIndex}: ${message}`);
  }
}

/** RFC-style CSV row parser supporting quoted fields and configurable delimiter. */
export function parseCsvLines(
  text: string,
  delimiter: "," | ";" = ",",
): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const pushField = () => {
    row.push(field);
    field = "";
  };

  const pushRow = () => {
    if (row.length > 0 || field.length > 0) {
      pushField();
      rows.push(row);
      row = [];
    } else if (field.length > 0) {
      pushField();
      rows.push(row);
      row = [];
    }
  };

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      pushField();
    } else if (ch === "\n") {
      pushRow();
    } else if (ch === "\r") {
      // skip
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    pushField();
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim().length > 0));
}

export function normalizeDescription(value: string): string {
  return value
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function formatAmountTwoDp(amount: string, decimalSeparator: "," | "."): string {
  const normalized = amount.trim().replace(/\s/g, "");
  const withDot =
    decimalSeparator === ","
      ? normalized.replace(/\./g, "").replace(",", ".")
      : normalized.replace(/,/g, "");
  const num = Number(withDot);
  if (!Number.isFinite(num)) {
    throw new Error(`Importe inválido: ${amount}`);
  }
  return num.toFixed(2);
}

export function parseDdMmYyyy(value: string): string {
  const trimmed = value.trim();
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (!m) {
    throw new Error(`Fecha inválida (DD/MM/YYYY): ${value}`);
  }
  const day = m[1]!.padStart(2, "0");
  const month = m[2]!.padStart(2, "0");
  const year = m[3]!;
  return `${year}-${month}-${day}`;
}

export function parseBankCsv(
  csvText: string,
  profile: BankImportProfileConfig,
): ParsedBankCsvRow[] {
  const table = parseCsvLines(csvText.trim(), profile.delimiter);
  if (table.length < 2) {
    return [];
  }

  const header = table[0]!.map((h) => h.trim());
  const headerIndex: Record<string, number> = {};
  header.forEach((name, idx) => {
    headerIndex[name.toLowerCase()] = idx;
  });

  const col = profile.columnMapping;
  const resolveCol = (key: string): number => {
    const idx = headerIndex[key.toLowerCase()];
    if (idx === undefined) {
      throw new CsvParseError(0, `Columna no encontrada: ${key}`);
    }
    return idx;
  };

  const bookingIdx = resolveCol(col.bookingDate);
  const amountIdx = resolveCol(col.amount);
  const valueIdx = col.valueDate ? resolveCol(col.valueDate) : null;
  const descIdx = col.description ? resolveCol(col.description) : null;
  const refIdx = col.reference ? resolveCol(col.reference) : null;

  const result: ParsedBankCsvRow[] = [];

  for (let i = 1; i < table.length; i += 1) {
    const cells = table[i]!;
    const get = (idx: number | null): string =>
      idx === null ? "" : (cells[idx] ?? "").trim();

    try {
      const bookingRaw = get(bookingIdx);
      const amountRaw = get(amountIdx);
      if (!bookingRaw && !amountRaw) continue;

      const bookingDate = parseDdMmYyyy(bookingRaw);
      const valueRaw = valueIdx !== null ? get(valueIdx) : "";
      const valueDate = valueRaw ? parseDdMmYyyy(valueRaw) : null;
      const amount = formatAmountTwoDp(amountRaw, profile.decimalSeparator);
      const description = descIdx !== null ? get(descIdx) : "";
      const reference = refIdx !== null ? get(refIdx) : "";

      const raw: Record<string, string> = {};
      header.forEach((name, idx) => {
        raw[name] = cells[idx] ?? "";
      });

      result.push({
        rowIndex: i,
        bookingDate,
        valueDate,
        amount,
        description,
        reference,
        raw,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error de parseo";
      throw new CsvParseError(i + 1, message);
    }
  }

  return result;
}

/**
 * Q-08: SHA-256 duplicate key from bankAccountId, bookingDate, amount (2dp),
 * normalized description, and reference (empty reference allowed).
 */
export function computeTransactionDuplicateHash(params: {
  bankAccountId: string;
  bookingDate: string;
  amount: string;
  description: string;
  reference: string;
}): string {
  const payload = [
    params.bankAccountId.trim().toLowerCase(),
    params.bookingDate.trim(),
    formatAmountTwoDp(params.amount, "."),
    normalizeDescription(params.description),
    params.reference.trim().toLowerCase(),
  ].join("|");
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

export function computeFileFingerprint(csvText: string): string {
  return createHash("sha256").update(csvText, "utf8").digest("hex");
}