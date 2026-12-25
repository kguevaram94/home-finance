-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "OwnerCode" AS ENUM ('KEVIN', 'BEATRIZ');

-- CreateEnum
CREATE TYPE "LedgerAccountType" AS ENUM ('ASSET', 'LIABILITY', 'EQUITY', 'EXPENSE', 'INCOME', 'CONTROL');

-- CreateEnum
CREATE TYPE "AccountScope" AS ENUM ('LEDGER', 'BANK');

-- CreateEnum
CREATE TYPE "BankAccountKind" AS ENUM ('JOINT', 'PERSONAL', 'OTHER');

-- CreateEnum
CREATE TYPE "CapitalReviewStatus" AS ENUM ('DRAFT', 'PENDING_EVIDENCE', 'PENDING_APPROVAL', 'PARTIALLY_APPROVED', 'REJECTED', 'APPROVED', 'POSTED', 'SUPERSEDED');

-- CreateEnum
CREATE TYPE "CapitalContributionKind" AS ENUM ('INITIAL_DECLARED', 'MORTGAGE_PRINCIPAL', 'EXTRAORDINARY_PRINCIPAL', 'EXPLICIT_CAPITAL', 'OTHER_APPROVED');

-- CreateEnum
CREATE TYPE "EvidenceType" AS ENUM ('DOCUMENT', 'DECLARATION', 'NONE');

-- CreateEnum
CREATE TYPE "FundingTrailStatus" AS ENUM ('OPEN', 'CONSUMED', 'REVERSED');

-- CreateEnum
CREATE TYPE "FundingMode" AS ENUM ('UNATTRIBUTED', 'JOINT_POOL', 'OWNER', 'EXTERNAL');

-- CreateEnum
CREATE TYPE "EqualizationPolicyType" AS ENUM ('MONTHLY_NET_DIFFERENCE', 'FIXED_MONTHLY', 'PERCENT_OF_PRINCIPAL', 'MANUAL', 'TARGET_DATE');

-- CreateEnum
CREATE TYPE "PolicyRecordStatus" AS ENUM ('DRAFT', 'ACTIVE', 'SUPERSEDED');

-- CreateEnum
CREATE TYPE "ResidualSequenceKind" AS ENUM ('EQUALIZATION', 'CAPITAL_50_50', 'EXPENSE_50_50');

-- CreateEnum
CREATE TYPE "MortgageLoanStatus" AS ENUM ('ACTIVE', 'PAID_OFF', 'REFINANCED');

-- CreateEnum
CREATE TYPE "AmortizationMethod" AS ENUM ('FRENCH', 'OTHER');

-- CreateEnum
CREATE TYPE "MortgageInstallmentStatus" AS ENUM ('SCHEDULED', 'DUE', 'PAID', 'PARTIALLY_PAID', 'SKIPPED');

-- CreateEnum
CREATE TYPE "ExtraordinaryRepaymentEffect" AS ENUM ('REDUCE_TERM', 'REDUCE_INSTALLMENT');

-- CreateEnum
CREATE TYPE "BankImportBatchStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'PARTIAL');

-- CreateEnum
CREATE TYPE "BankImportRowStatus" AS ENUM ('CREATED', 'DUPLICATE', 'SKIPPED', 'ERROR');

-- CreateEnum
CREATE TYPE "BankTransactionDirection" AS ENUM ('DEBIT', 'CREDIT');

-- CreateEnum
CREATE TYPE "BankTransactionStatus" AS ENUM ('DRAFT', 'IMPORTED', 'CLASSIFIED', 'POSTED', 'RECONCILED', 'REVERSED');

-- CreateEnum
CREATE TYPE "CapitalCashState" AS ENUM ('NONE', 'PENDING', 'RECOGNIZED', 'REVERSED');

-- CreateEnum
CREATE TYPE "SplitTreatment" AS ENUM ('EXPENSE', 'MORTGAGE_INTEREST', 'MORTGAGE_PRINCIPAL', 'OWNER_TRANSFER_IN', 'INCOME', 'EXTERNAL_OWNER_PAYMENT', 'TRANSFER', 'OTHER');

-- CreateEnum
CREATE TYPE "JournalSourceType" AS ENUM ('TRANSACTION_POST', 'TRANSACTION_REVERSAL', 'CAPITAL_RECOGNITION', 'CAPITAL_REVERSAL', 'EXTRAORDINARY_REPAYMENT', 'OPENING_BALANCE', 'MANUAL_ADJUSTMENT', 'FUNDING_TRAIL');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "code" "OwnerCode" NOT NULL,
    "displayName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMPTZ(6) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Property" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "purchasePrice" DECIMAL(14,2),
    "valuation" DECIMAL(14,2),
    "purchaseDate" DATE,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Property_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PropertyOwner" (
    "propertyId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "legalSharePercent" DECIMAL(5,2),
    "legalShareEffectiveFrom" DATE,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "PropertyOwner_pkey" PRIMARY KEY ("propertyId","userId")
);

-- CreateTable
CREATE TABLE "Account" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "scope" "AccountScope" NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ledgerAccountType" "LedgerAccountType",
    "bankAccountKind" "BankAccountKind",
    "ibanFingerprint" TEXT,
    "currency" CHAR(3) NOT NULL DEFAULT 'EUR',
    "ownerUserId" UUID,
    "mortgageLoanId" UUID,
    "expenseCategoryId" UUID,
    "incomeCategoryId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JournalEntry" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "entryDate" DATE NOT NULL,
    "sourceType" "JournalSourceType" NOT NULL,
    "sourceId" UUID,
    "reversesEntryId" UUID,
    "memo" TEXT,
    "postedAt" TIMESTAMPTZ(6) NOT NULL,
    "postedByUserId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JournalEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JournalLine" (
    "id" UUID NOT NULL,
    "journalEntryId" UUID NOT NULL,
    "accountId" UUID NOT NULL,
    "debit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "credit" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "bankTransactionSplitId" UUID,
    "capitalConceptId" UUID,

    CONSTRAINT "JournalLine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapitalConcept" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "attributedUserId" UUID NOT NULL,
    "conceptKey" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "reviewStatus" "CapitalReviewStatus" NOT NULL DEFAULT 'DRAFT',
    "contributionKind" "CapitalContributionKind" NOT NULL DEFAULT 'INITIAL_DECLARED',
    "isInitialCapital" BOOLEAN NOT NULL DEFAULT true,
    "version" INTEGER NOT NULL DEFAULT 1,
    "paymentDate" DATE,
    "evidenceType" "EvidenceType" NOT NULL DEFAULT 'NONE',
    "documentReference" TEXT,
    "declarationText" TEXT,
    "rejectionReason" TEXT,
    "rejectedByUserId" UUID,
    "rejectedAt" TIMESTAMPTZ(6),
    "supersedesId" UUID,
    "recognitionJournalEntryId" UUID,
    "fundingTrailId" UUID,
    "notes" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "CapitalConcept_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapitalConceptApproval" (
    "id" UUID NOT NULL,
    "capitalConceptId" UUID NOT NULL,
    "approverUserId" UUID NOT NULL,
    "approvedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notes" TEXT,

    CONSTRAINT "CapitalConceptApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FundingTrail" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "ownerUserId" UUID NOT NULL,
    "sourceBankTransactionId" UUID,
    "originalAmount" DECIMAL(14,2) NOT NULL,
    "remainingAmount" DECIMAL(14,2) NOT NULL,
    "status" "FundingTrailStatus" NOT NULL DEFAULT 'OPEN',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "FundingTrail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FundingTrailAllocation" (
    "id" UUID NOT NULL,
    "fundingTrailId" UUID NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "capitalConceptId" UUID,
    "bankTransactionSplitId" UUID,
    "extraordinaryRepaymentId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FundingTrailAllocation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EqualizationPolicy" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "policyType" "EqualizationPolicyType" NOT NULL,
    "parameters" JSONB NOT NULL,
    "effectiveFrom" DATE NOT NULL,
    "effectiveTo" DATE,
    "status" "PolicyRecordStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "EqualizationPolicy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResidualSequenceState" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "sequenceKind" "ResidualSequenceKind" NOT NULL,
    "nextRecipient" "OwnerCode" NOT NULL,
    "turnCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ResidualSequenceState_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MortgageLoan" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "initialPrincipal" DECIMAL(14,2) NOT NULL,
    "annualInterestRate" DECIMAL(10,6) NOT NULL,
    "termMonths" INTEGER NOT NULL,
    "startDate" DATE NOT NULL,
    "amortizationMethod" "AmortizationMethod",
    "paymentDay" INTEGER,
    "firstInstallmentDate" DATE,
    "monthlyPaymentAmount" DECIMAL(14,2),
    "scheduleVersion" INTEGER NOT NULL DEFAULT 1,
    "status" "MortgageLoanStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "MortgageLoan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MortgageInstallmentProjection" (
    "id" UUID NOT NULL,
    "mortgageLoanId" UUID NOT NULL,
    "scheduleVersion" INTEGER NOT NULL,
    "periodIndex" INTEGER NOT NULL,
    "dueDate" DATE,
    "openingPrincipal" DECIMAL(14,2) NOT NULL,
    "interestAmount" DECIMAL(14,2) NOT NULL,
    "principalAmount" DECIMAL(14,2) NOT NULL,
    "paymentAmount" DECIMAL(14,2) NOT NULL,
    "closingPrincipal" DECIMAL(14,2) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "MortgageInstallmentProjection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MortgageInstallmentActual" (
    "id" UUID NOT NULL,
    "mortgageLoanId" UUID NOT NULL,
    "periodIndex" INTEGER NOT NULL,
    "dueDate" DATE,
    "actualAmount" DECIMAL(14,2),
    "bankTransactionId" UUID,
    "status" "MortgageInstallmentStatus" NOT NULL DEFAULT 'SCHEDULED',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "MortgageInstallmentActual_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExtraordinaryRepayment" (
    "id" UUID NOT NULL,
    "mortgageLoanId" UUID NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "paymentDate" DATE NOT NULL,
    "effect" "ExtraordinaryRepaymentEffect" NOT NULL DEFAULT 'REDUCE_TERM',
    "bankTransactionId" UUID,
    "notes" TEXT,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ExtraordinaryRepayment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExpenseCategory" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isCapitalEligibleDefault" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ExpenseCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IncomeCategory" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "IncomeCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AllocationRule" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "expenseCategoryId" UUID NOT NULL,
    "effectiveFrom" DATE NOT NULL,
    "effectiveTo" DATE,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "AllocationRule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AllocationRuleShare" (
    "ruleId" UUID NOT NULL,
    "ownerUserId" UUID NOT NULL,
    "sharePercent" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "AllocationRuleShare_pkey" PRIMARY KEY ("ruleId","ownerUserId")
);

-- CreateTable
CREATE TABLE "BankImportProfile" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "delimiter" TEXT NOT NULL DEFAULT ',',
    "decimalSeparator" TEXT NOT NULL DEFAULT ',',
    "dateFormat" TEXT NOT NULL DEFAULT 'DD/MM/YYYY',
    "columnMapping" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "BankImportProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankImportBatch" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "bankAccountId" UUID NOT NULL,
    "profileId" UUID,
    "fingerprint" TEXT NOT NULL,
    "importedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "importedByUserId" UUID NOT NULL,
    "status" "BankImportBatchStatus" NOT NULL DEFAULT 'PENDING',
    "documentId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "BankImportBatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankImportRow" (
    "id" UUID NOT NULL,
    "bankImportBatchId" UUID NOT NULL,
    "rowIndex" INTEGER NOT NULL,
    "rawPayload" JSONB NOT NULL,
    "bankTransactionId" UUID,
    "duplicateOfRowId" UUID,
    "status" "BankImportRowStatus" NOT NULL DEFAULT 'CREATED',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BankImportRow_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankTransaction" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "bankAccountId" UUID NOT NULL,
    "bankImportBatchId" UUID,
    "bookingDate" DATE NOT NULL,
    "valueDate" DATE,
    "effectiveDateOverride" DATE,
    "direction" "BankTransactionDirection" NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "counterparty" TEXT,
    "reference" TEXT,
    "description" TEXT,
    "duplicateHash" TEXT,
    "status" "BankTransactionStatus" NOT NULL DEFAULT 'IMPORTED',
    "capitalState" "CapitalCashState" NOT NULL DEFAULT 'NONE',
    "isExternalOwnerPayment" BOOLEAN NOT NULL DEFAULT false,
    "reversesTransactionId" UUID,
    "postedAt" TIMESTAMPTZ(6),
    "postedByUserId" UUID,
    "reconciledAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "BankTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BankTransactionSplit" (
    "id" UUID NOT NULL,
    "bankTransactionId" UUID NOT NULL,
    "sequence" INTEGER NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "treatment" "SplitTreatment" NOT NULL,
    "expenseCategoryId" UUID,
    "incomeCategoryId" UUID,
    "fundingMode" "FundingMode" NOT NULL DEFAULT 'UNATTRIBUTED',
    "fundingOwnerUserId" UUID,
    "fundingTrailId" UUID,
    "capitalConceptId" UUID,
    "notes" TEXT,
    "supersededBySplitId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "BankTransactionSplit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Document" (
    "id" UUID NOT NULL,
    "propertyId" UUID NOT NULL,
    "storagePath" TEXT NOT NULL,
    "originalFilename" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "byteSize" BIGINT NOT NULL,
    "checksumSha256" TEXT NOT NULL,
    "uploadedByUserId" UUID NOT NULL,
    "uploadedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supersededByDocumentId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentLink" (
    "documentId" UUID NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" UUID NOT NULL,

    CONSTRAINT "DocumentLink_pkey" PRIMARY KEY ("documentId","entityType","entityId")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" UUID NOT NULL,
    "propertyId" UUID,
    "actorUserId" UUID,
    "at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" UUID NOT NULL,
    "beforeJson" JSONB,
    "afterJson" JSONB,
    "reason" TEXT,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_code_key" ON "User"("code");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Session_tokenHash_key" ON "Session"("tokenHash");

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "Session"("userId");

-- CreateIndex
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "Property_slug_key" ON "Property"("slug");

-- CreateIndex
CREATE INDEX "Account_propertyId_scope_idx" ON "Account"("propertyId", "scope");

-- CreateIndex
CREATE UNIQUE INDEX "Account_propertyId_code_key" ON "Account"("propertyId", "code");

-- CreateIndex
CREATE INDEX "JournalEntry_propertyId_entryDate_idx" ON "JournalEntry"("propertyId", "entryDate");

-- CreateIndex
CREATE INDEX "JournalEntry_sourceType_sourceId_idx" ON "JournalEntry"("sourceType", "sourceId");

-- CreateIndex
CREATE INDEX "JournalLine_journalEntryId_idx" ON "JournalLine"("journalEntryId");

-- CreateIndex
CREATE INDEX "JournalLine_accountId_idx" ON "JournalLine"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "CapitalConcept_supersedesId_key" ON "CapitalConcept"("supersedesId");

-- CreateIndex
CREATE UNIQUE INDEX "CapitalConcept_recognitionJournalEntryId_key" ON "CapitalConcept"("recognitionJournalEntryId");

-- CreateIndex
CREATE INDEX "CapitalConcept_propertyId_reviewStatus_idx" ON "CapitalConcept"("propertyId", "reviewStatus");

-- CreateIndex
CREATE INDEX "CapitalConcept_attributedUserId_reviewStatus_idx" ON "CapitalConcept"("attributedUserId", "reviewStatus");

-- CreateIndex
CREATE UNIQUE INDEX "CapitalConcept_propertyId_conceptKey_version_key" ON "CapitalConcept"("propertyId", "conceptKey", "version");

-- CreateIndex
CREATE UNIQUE INDEX "CapitalConceptApproval_capitalConceptId_approverUserId_key" ON "CapitalConceptApproval"("capitalConceptId", "approverUserId");

-- CreateIndex
CREATE INDEX "FundingTrail_propertyId_ownerUserId_status_idx" ON "FundingTrail"("propertyId", "ownerUserId", "status");

-- CreateIndex
CREATE INDEX "FundingTrailAllocation_fundingTrailId_idx" ON "FundingTrailAllocation"("fundingTrailId");

-- CreateIndex
CREATE INDEX "EqualizationPolicy_propertyId_effectiveFrom_idx" ON "EqualizationPolicy"("propertyId", "effectiveFrom");

-- CreateIndex
CREATE UNIQUE INDEX "ResidualSequenceState_propertyId_sequenceKind_key" ON "ResidualSequenceState"("propertyId", "sequenceKind");

-- CreateIndex
CREATE UNIQUE INDEX "MortgageInstallmentProjection_mortgageLoanId_scheduleVersio_key" ON "MortgageInstallmentProjection"("mortgageLoanId", "scheduleVersion", "periodIndex");

-- CreateIndex
CREATE UNIQUE INDEX "MortgageInstallmentActual_mortgageLoanId_periodIndex_key" ON "MortgageInstallmentActual"("mortgageLoanId", "periodIndex");

-- CreateIndex
CREATE INDEX "ExtraordinaryRepayment_mortgageLoanId_paymentDate_idx" ON "ExtraordinaryRepayment"("mortgageLoanId", "paymentDate");

-- CreateIndex
CREATE UNIQUE INDEX "ExpenseCategory_propertyId_key_key" ON "ExpenseCategory"("propertyId", "key");

-- CreateIndex
CREATE UNIQUE INDEX "IncomeCategory_propertyId_key_key" ON "IncomeCategory"("propertyId", "key");

-- CreateIndex
CREATE INDEX "AllocationRule_expenseCategoryId_effectiveFrom_idx" ON "AllocationRule"("expenseCategoryId", "effectiveFrom");

-- CreateIndex
CREATE UNIQUE INDEX "BankImportProfile_propertyId_key_key" ON "BankImportProfile"("propertyId", "key");

-- CreateIndex
CREATE INDEX "BankImportBatch_propertyId_importedAt_idx" ON "BankImportBatch"("propertyId", "importedAt");

-- CreateIndex
CREATE UNIQUE INDEX "BankImportBatch_bankAccountId_fingerprint_key" ON "BankImportBatch"("bankAccountId", "fingerprint");

-- CreateIndex
CREATE UNIQUE INDEX "BankImportRow_bankImportBatchId_rowIndex_key" ON "BankImportRow"("bankImportBatchId", "rowIndex");

-- CreateIndex
CREATE INDEX "BankTransaction_bankAccountId_bookingDate_idx" ON "BankTransaction"("bankAccountId", "bookingDate");

-- CreateIndex
CREATE INDEX "BankTransaction_propertyId_duplicateHash_idx" ON "BankTransaction"("propertyId", "duplicateHash");

-- CreateIndex
CREATE UNIQUE INDEX "BankTransactionSplit_supersededBySplitId_key" ON "BankTransactionSplit"("supersededBySplitId");

-- CreateIndex
CREATE UNIQUE INDEX "BankTransactionSplit_bankTransactionId_sequence_key" ON "BankTransactionSplit"("bankTransactionId", "sequence");

-- CreateIndex
CREATE UNIQUE INDEX "Document_supersededByDocumentId_key" ON "Document"("supersededByDocumentId");

-- CreateIndex
CREATE INDEX "Document_propertyId_checksumSha256_idx" ON "Document"("propertyId", "checksumSha256");

-- CreateIndex
CREATE INDEX "AuditLog_entityType_entityId_at_idx" ON "AuditLog"("entityType", "entityId", "at");

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyOwner" ADD CONSTRAINT "PropertyOwner_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyOwner" ADD CONSTRAINT "PropertyOwner_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_mortgageLoanId_fkey" FOREIGN KEY ("mortgageLoanId") REFERENCES "MortgageLoan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_expenseCategoryId_fkey" FOREIGN KEY ("expenseCategoryId") REFERENCES "ExpenseCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_incomeCategoryId_fkey" FOREIGN KEY ("incomeCategoryId") REFERENCES "IncomeCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalEntry" ADD CONSTRAINT "JournalEntry_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalEntry" ADD CONSTRAINT "JournalEntry_postedByUserId_fkey" FOREIGN KEY ("postedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalEntry" ADD CONSTRAINT "JournalEntry_reversesEntryId_fkey" FOREIGN KEY ("reversesEntryId") REFERENCES "JournalEntry"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalLine" ADD CONSTRAINT "JournalLine_journalEntryId_fkey" FOREIGN KEY ("journalEntryId") REFERENCES "JournalEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalLine" ADD CONSTRAINT "JournalLine_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalLine" ADD CONSTRAINT "JournalLine_bankTransactionSplitId_fkey" FOREIGN KEY ("bankTransactionSplitId") REFERENCES "BankTransactionSplit"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JournalLine" ADD CONSTRAINT "JournalLine_capitalConceptId_fkey" FOREIGN KEY ("capitalConceptId") REFERENCES "CapitalConcept"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConcept" ADD CONSTRAINT "CapitalConcept_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConcept" ADD CONSTRAINT "CapitalConcept_attributedUserId_fkey" FOREIGN KEY ("attributedUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConcept" ADD CONSTRAINT "CapitalConcept_supersedesId_fkey" FOREIGN KEY ("supersedesId") REFERENCES "CapitalConcept"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConcept" ADD CONSTRAINT "CapitalConcept_recognitionJournalEntryId_fkey" FOREIGN KEY ("recognitionJournalEntryId") REFERENCES "JournalEntry"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConcept" ADD CONSTRAINT "CapitalConcept_fundingTrailId_fkey" FOREIGN KEY ("fundingTrailId") REFERENCES "FundingTrail"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConceptApproval" ADD CONSTRAINT "CapitalConceptApproval_capitalConceptId_fkey" FOREIGN KEY ("capitalConceptId") REFERENCES "CapitalConcept"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapitalConceptApproval" ADD CONSTRAINT "CapitalConceptApproval_approverUserId_fkey" FOREIGN KEY ("approverUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrail" ADD CONSTRAINT "FundingTrail_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrail" ADD CONSTRAINT "FundingTrail_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrail" ADD CONSTRAINT "FundingTrail_sourceBankTransactionId_fkey" FOREIGN KEY ("sourceBankTransactionId") REFERENCES "BankTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrailAllocation" ADD CONSTRAINT "FundingTrailAllocation_fundingTrailId_fkey" FOREIGN KEY ("fundingTrailId") REFERENCES "FundingTrail"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrailAllocation" ADD CONSTRAINT "FundingTrailAllocation_capitalConceptId_fkey" FOREIGN KEY ("capitalConceptId") REFERENCES "CapitalConcept"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrailAllocation" ADD CONSTRAINT "FundingTrailAllocation_bankTransactionSplitId_fkey" FOREIGN KEY ("bankTransactionSplitId") REFERENCES "BankTransactionSplit"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FundingTrailAllocation" ADD CONSTRAINT "FundingTrailAllocation_extraordinaryRepaymentId_fkey" FOREIGN KEY ("extraordinaryRepaymentId") REFERENCES "ExtraordinaryRepayment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EqualizationPolicy" ADD CONSTRAINT "EqualizationPolicy_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResidualSequenceState" ADD CONSTRAINT "ResidualSequenceState_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MortgageLoan" ADD CONSTRAINT "MortgageLoan_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MortgageInstallmentProjection" ADD CONSTRAINT "MortgageInstallmentProjection_mortgageLoanId_fkey" FOREIGN KEY ("mortgageLoanId") REFERENCES "MortgageLoan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MortgageInstallmentActual" ADD CONSTRAINT "MortgageInstallmentActual_mortgageLoanId_fkey" FOREIGN KEY ("mortgageLoanId") REFERENCES "MortgageLoan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MortgageInstallmentActual" ADD CONSTRAINT "MortgageInstallmentActual_bankTransactionId_fkey" FOREIGN KEY ("bankTransactionId") REFERENCES "BankTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExtraordinaryRepayment" ADD CONSTRAINT "ExtraordinaryRepayment_mortgageLoanId_fkey" FOREIGN KEY ("mortgageLoanId") REFERENCES "MortgageLoan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExtraordinaryRepayment" ADD CONSTRAINT "ExtraordinaryRepayment_bankTransactionId_fkey" FOREIGN KEY ("bankTransactionId") REFERENCES "BankTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExpenseCategory" ADD CONSTRAINT "ExpenseCategory_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IncomeCategory" ADD CONSTRAINT "IncomeCategory_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AllocationRule" ADD CONSTRAINT "AllocationRule_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AllocationRule" ADD CONSTRAINT "AllocationRule_expenseCategoryId_fkey" FOREIGN KEY ("expenseCategoryId") REFERENCES "ExpenseCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AllocationRuleShare" ADD CONSTRAINT "AllocationRuleShare_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AllocationRule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AllocationRuleShare" ADD CONSTRAINT "AllocationRuleShare_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportProfile" ADD CONSTRAINT "BankImportProfile_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportBatch" ADD CONSTRAINT "BankImportBatch_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportBatch" ADD CONSTRAINT "BankImportBatch_bankAccountId_fkey" FOREIGN KEY ("bankAccountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportBatch" ADD CONSTRAINT "BankImportBatch_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "BankImportProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportBatch" ADD CONSTRAINT "BankImportBatch_importedByUserId_fkey" FOREIGN KEY ("importedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportBatch" ADD CONSTRAINT "BankImportBatch_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportRow" ADD CONSTRAINT "BankImportRow_bankImportBatchId_fkey" FOREIGN KEY ("bankImportBatchId") REFERENCES "BankImportBatch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportRow" ADD CONSTRAINT "BankImportRow_bankTransactionId_fkey" FOREIGN KEY ("bankTransactionId") REFERENCES "BankTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankImportRow" ADD CONSTRAINT "BankImportRow_duplicateOfRowId_fkey" FOREIGN KEY ("duplicateOfRowId") REFERENCES "BankImportRow"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransaction" ADD CONSTRAINT "BankTransaction_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransaction" ADD CONSTRAINT "BankTransaction_bankAccountId_fkey" FOREIGN KEY ("bankAccountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransaction" ADD CONSTRAINT "BankTransaction_bankImportBatchId_fkey" FOREIGN KEY ("bankImportBatchId") REFERENCES "BankImportBatch"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransaction" ADD CONSTRAINT "BankTransaction_postedByUserId_fkey" FOREIGN KEY ("postedByUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransaction" ADD CONSTRAINT "BankTransaction_reversesTransactionId_fkey" FOREIGN KEY ("reversesTransactionId") REFERENCES "BankTransaction"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransactionSplit" ADD CONSTRAINT "BankTransactionSplit_bankTransactionId_fkey" FOREIGN KEY ("bankTransactionId") REFERENCES "BankTransaction"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransactionSplit" ADD CONSTRAINT "BankTransactionSplit_expenseCategoryId_fkey" FOREIGN KEY ("expenseCategoryId") REFERENCES "ExpenseCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransactionSplit" ADD CONSTRAINT "BankTransactionSplit_incomeCategoryId_fkey" FOREIGN KEY ("incomeCategoryId") REFERENCES "IncomeCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransactionSplit" ADD CONSTRAINT "BankTransactionSplit_fundingTrailId_fkey" FOREIGN KEY ("fundingTrailId") REFERENCES "FundingTrail"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BankTransactionSplit" ADD CONSTRAINT "BankTransactionSplit_supersededBySplitId_fkey" FOREIGN KEY ("supersededBySplitId") REFERENCES "BankTransactionSplit"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_uploadedByUserId_fkey" FOREIGN KEY ("uploadedByUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_supersededByDocumentId_fkey" FOREIGN KEY ("supersededByDocumentId") REFERENCES "Document"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocumentLink" ADD CONSTRAINT "DocumentLink_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Document"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog" ADD CONSTRAINT "AuditLog_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

