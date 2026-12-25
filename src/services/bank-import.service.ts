import {
  BankImportBatchStatus,
  BankImportRowStatus,
  BankTransactionDirection,
  BankTransactionStatus,
  Prisma,
} from "@prisma/client";
import { prisma } from "@/lib/db";
import {
  computeFileFingerprint,
  computeTransactionDuplicateHash,
  parseBankCsv,
  type BankImportProfileConfig,
} from "@/lib/csv-parser";

export class BankImportError extends Error {
  readonly name = "BankImportError";
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

type Tx = Prisma.TransactionClient;

export type ImportPreviewRow = {
  rowIndex: number;
  bookingDate: string;
  valueDate: string | null;
  amount: string;
  description: string;
  reference: string;
  duplicateHash: string;
  isDuplicate: boolean;
  existingTransactionId: string | null;
};

function profileFromDb(row: {
  delimiter: string;
  decimalSeparator: string;
  dateFormat: string;
  columnMapping: unknown;
}): BankImportProfileConfig {
  const delim = row.delimiter === ";" ? ";" : ",";
  const dec = row.decimalSeparator === "." ? "." : ",";
  const mapping = row.columnMapping as BankImportProfileConfig["columnMapping"];
  return {
    delimiter: delim,
    decimalSeparator: dec,
    dateFormat: row.dateFormat,
    columnMapping: mapping,
  };
}

export async function listBankImportProfiles(propertyId: string) {
  return prisma.bankImportProfile.findMany({
    where: { propertyId },
    orderBy: { key: "asc" },
  });
}

export async function upsertBankImportProfile(params: {
  propertyId: string;
  key: string;
  name: string;
  delimiter: "," | ";";
  decimalSeparator: "," | ".";
  dateFormat?: string;
  columnMapping: BankImportProfileConfig["columnMapping"];
}) {
  return prisma.bankImportProfile.upsert({
    where: {
      propertyId_key: { propertyId: params.propertyId, key: params.key },
    },
    create: {
      propertyId: params.propertyId,
      key: params.key,
      name: params.name,
      delimiter: params.delimiter,
      decimalSeparator: params.decimalSeparator,
      dateFormat: params.dateFormat ?? "DD/MM/YYYY",
      columnMapping: params.columnMapping,
    },
    update: {
      name: params.name,
      delimiter: params.delimiter,
      decimalSeparator: params.decimalSeparator,
      dateFormat: params.dateFormat ?? "DD/MM/YYYY",
      columnMapping: params.columnMapping,
    },
  });
}

async function findDuplicateTransaction(
  bankAccountId: string,
  duplicateHash: string,
  db: Tx | typeof prisma,
) {
  return db.bankTransaction.findFirst({
    where: { bankAccountId, duplicateHash },
    select: { id: true },
  });
}

export async function previewBankImport(params: {
  propertyId: string;
  bankAccountId: string;
  profileId: string;
  csvText: string;
}): Promise<{ rows: ImportPreviewRow[]; fileFingerprint: string }> {
  const profile = await prisma.bankImportProfile.findFirstOrThrow({
    where: { id: params.profileId, propertyId: params.propertyId },
  });

  const config = profileFromDb(profile);
  const parsed = parseBankCsv(params.csvText, config);
  const fileFingerprint = computeFileFingerprint(params.csvText);

  const rows: ImportPreviewRow[] = [];
  for (const row of parsed) {
    const duplicateHash = computeTransactionDuplicateHash({
      bankAccountId: params.bankAccountId,
      bookingDate: row.bookingDate,
      amount: row.amount,
      description: row.description,
      reference: row.reference,
    });
    const existing = await findDuplicateTransaction(
      params.bankAccountId,
      duplicateHash,
      prisma,
    );
    rows.push({
      rowIndex: row.rowIndex,
      bookingDate: row.bookingDate,
      valueDate: row.valueDate,
      amount: row.amount,
      description: row.description,
      reference: row.reference,
      duplicateHash,
      isDuplicate: Boolean(existing),
      existingTransactionId: existing?.id ?? null,
    });
  }

  return { rows, fileFingerprint };
}

export async function commitBankImport(params: {
  propertyId: string;
  bankAccountId: string;
  profileId: string;
  csvText: string;
  actorUserId: string;
  mode: "preview" | "commit";
  overrideDuplicate?: boolean;
  overrideReason?: string;
}): Promise<
  | Awaited<ReturnType<typeof previewBankImport>>
  | {
      batchId: string;
      createdCount: number;
      skippedCount: number;
      fileFingerprint: string;
    }
> {
  if (params.mode === "preview") {
    return previewBankImport({
      propertyId: params.propertyId,
      bankAccountId: params.bankAccountId,
      profileId: params.profileId,
      csvText: params.csvText,
    });
  }

  const preview = await previewBankImport({
    propertyId: params.propertyId,
    bankAccountId: params.bankAccountId,
    profileId: params.profileId,
    csvText: params.csvText,
  });

  const fileFingerprint = preview.fileFingerprint;
  const override = params.overrideDuplicate === true;
  const reason = params.overrideReason?.trim() ?? "";

  if (override && !reason) {
    throw new BankImportError(
      "OVERRIDE_REASON_REQUIRED",
      "Se requiere motivo para importar duplicados",
    );
  }

  return prisma.$transaction(async (tx) => {
    const existingBatch = await tx.bankImportBatch.findUnique({
      where: {
        bankAccountId_fingerprint: {
          bankAccountId: params.bankAccountId,
          fingerprint: fileFingerprint,
        },
      },
    });

    const batch =
      existingBatch ??
      (await tx.bankImportBatch.create({
        data: {
          propertyId: params.propertyId,
          bankAccountId: params.bankAccountId,
          profileId: params.profileId,
          fingerprint: fileFingerprint,
          importedByUserId: params.actorUserId,
          status: BankImportBatchStatus.PENDING,
        },
      }));

    let createdCount = 0;
    let skippedCount = 0;

    for (const row of preview.rows) {
      const parsed = {
        bookingDate: row.bookingDate,
        valueDate: row.valueDate,
        amount: row.amount,
        description: row.description,
        reference: row.reference,
        raw: {},
        rowIndex: row.rowIndex,
      };

      const dup = await findDuplicateTransaction(
        params.bankAccountId,
        row.duplicateHash,
        tx,
      );

      if (dup && !override) {
        const existingRow = await tx.bankImportRow.findUnique({
          where: {
            bankImportBatchId_rowIndex: {
              bankImportBatchId: batch.id,
              rowIndex: row.rowIndex,
            },
          },
        });
        if (!existingRow) {
          await tx.bankImportRow.create({
            data: {
              bankImportBatchId: batch.id,
              rowIndex: row.rowIndex,
              rawPayload: parsed,
              status: BankImportRowStatus.SKIPPED,
            },
          });
        }
        skippedCount += 1;
        continue;
      }

      if (dup && override) {
        await tx.auditLog.create({
          data: {
            propertyId: params.propertyId,
            actorUserId: params.actorUserId,
            action: "BANK_IMPORT_DUPLICATE_OVERRIDE",
            entityType: "BankImportBatch",
            entityId: batch.id,
            reason,
            afterJson: {
              duplicateHash: row.duplicateHash,
              existingTransactionId: dup.id,
            },
          },
        });
      }

      const amount = new Prisma.Decimal(row.amount);
      const direction =
        amount.gte(0)
          ? BankTransactionDirection.CREDIT
          : BankTransactionDirection.DEBIT;
      const absAmount = amount.abs();

      const txn = await tx.bankTransaction.create({
        data: {
          propertyId: params.propertyId,
          bankAccountId: params.bankAccountId,
          bankImportBatchId: batch.id,
          bookingDate: new Date(row.bookingDate),
          valueDate: row.valueDate ? new Date(row.valueDate) : null,
          direction,
          amount: absAmount,
          description: row.description || null,
          reference: row.reference || null,
          duplicateHash: row.duplicateHash,
          status: BankTransactionStatus.IMPORTED,
        },
      });

      await tx.bankImportRow.upsert({
        where: {
          bankImportBatchId_rowIndex: {
            bankImportBatchId: batch.id,
            rowIndex: row.rowIndex,
          },
        },
        create: {
          bankImportBatchId: batch.id,
          rowIndex: row.rowIndex,
          rawPayload: parsed,
          status: dup ? BankImportRowStatus.DUPLICATE : BankImportRowStatus.CREATED,
          bankTransactionId: txn.id,
        },
        update: {
          rawPayload: parsed,
          status: dup ? BankImportRowStatus.DUPLICATE : BankImportRowStatus.CREATED,
          bankTransactionId: txn.id,
        },
      });

      await tx.bankTransactionSplit.create({
        data: {
          bankTransactionId: txn.id,
          sequence: 0,
          amount: absAmount,
          treatment: direction === BankTransactionDirection.CREDIT ? "INCOME" : "EXPENSE",
          fundingMode: "UNATTRIBUTED",
        },
      });

      createdCount += 1;
    }

    await tx.bankImportBatch.update({
      where: { id: batch.id },
      data: {
        status:
          createdCount === 0 && skippedCount > 0
            ? BankImportBatchStatus.COMPLETED
            : BankImportBatchStatus.COMPLETED,
      },
    });

    return {
      batchId: batch.id,
      createdCount,
      skippedCount,
      fileFingerprint,
    };
  });
}

export async function listBankTransactions(propertyId: string) {
  return prisma.bankTransaction.findMany({
    where: { propertyId },
    include: {
      splits: {
        orderBy: { sequence: "asc" },
        include: {
          expenseCategory: true,
          incomeCategory: true,
          fundingTrail: true,
        },
      },
      bankAccount: { select: { id: true, code: true, name: true } },
    },
    orderBy: [{ bookingDate: "desc" }, { createdAt: "desc" }],
  });
}