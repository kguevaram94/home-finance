import {
  AccountScope,
  AmortizationMethod,
  CapitalContributionKind,
  CapitalReviewStatus,
  EqualizationPolicyType,
  EvidenceType,
  LedgerAccountType,
  MortgageLoanStatus,
  OwnerCode,
  PolicyRecordStatus,
  Prisma,
  PrismaClient,
  ResidualSequenceKind,
} from "@prisma/client";

const prisma = new PrismaClient();

const PROPERTY_SLUG = "malaga-home";

const KEVIN_PLACEHOLDER_EMAIL =
  process.env.OWNER_KEVIN_EMAIL ?? "kevin@example.home-finance.local";
const BEATRIZ_PLACEHOLDER_EMAIL =
  process.env.OWNER_BEATRIZ_EMAIL ?? "beatriz@example.home-finance.local";

const MORTGAGE_START = new Date("2026-10-16");
const POLICY_EFFECTIVE = new Date("2026-10-16");

const EXPENSE_CATEGORY_SEED: ReadonlyArray<{
  key: string;
  name: string;
  isCapitalEligibleDefault: boolean;
}> = [
  { key: "mortgage_interest", name: "Mortgage interest", isCapitalEligibleDefault: false },
  { key: "mortgage_life_insurance", name: "Mortgage life insurance", isCapitalEligibleDefault: false },
  { key: "mortgage_home_insurance", name: "Mortgage home insurance", isCapitalEligibleDefault: false },
  { key: "mortgage_bank_fees", name: "Mortgage bank fees", isCapitalEligibleDefault: false },
  { key: "property_tax_ibi", name: "Property tax (IBI)", isCapitalEligibleDefault: false },
  { key: "community_fees", name: "Community fees", isCapitalEligibleDefault: false },
  { key: "utilities", name: "Utilities", isCapitalEligibleDefault: false },
  { key: "ordinary_maintenance", name: "Ordinary maintenance", isCapitalEligibleDefault: false },
  { key: "other_shared_expense", name: "Other shared expense", isCapitalEligibleDefault: false },
];

const INCOME_CATEGORY_SEED: ReadonlyArray<{
  key: string;
  name: string;
  isDefault: boolean;
}> = [
  { key: "owner_transfer_in", name: "Owner transfer in", isDefault: false },
  { key: "rental_income", name: "Rental income", isDefault: false },
  { key: "bank_interest", name: "Bank interest", isDefault: false },
  { key: "refund_rebate", name: "Refund / rebate", isDefault: false },
  { key: "other_income", name: "Other income", isDefault: false },
  { key: "unclassified_inflow", name: "Unclassified inflow", isDefault: true },
];

const INITIAL_CAPITAL_SEED: ReadonlyArray<{
  conceptKey: string;
  label: string;
  amount: string;
  owner: OwnerCode;
}> = [
  { conceptKey: "kevin-arras", label: "Arras", amount: "20000.00", owner: OwnerCode.KEVIN },
  { conceptKey: "kevin-tasacion", label: "Tasación", amount: "707.00", owner: OwnerCode.KEVIN },
  {
    conceptKey: "kevin-broker-hipotecario",
    label: "Bróker hipotecario",
    amount: "3000.00",
    owner: OwnerCode.KEVIN,
  },
  {
    conceptKey: "kevin-inmobiliaria",
    label: "Inmobiliaria",
    amount: "2700.00",
    owner: OwnerCode.KEVIN,
  },
  {
    conceptKey: "beatriz-inmobiliaria",
    label: "Inmobiliaria",
    amount: "2700.00",
    owner: OwnerCode.BEATRIZ,
  },
  { conceptKey: "beatriz-gnr", label: "G.N.R.", amount: "2500.00", owner: OwnerCode.BEATRIZ },
  {
    conceptKey: "beatriz-entrada-no-financiada",
    label: "Entrada no financiada",
    amount: "8000.00",
    owner: OwnerCode.BEATRIZ,
  },
  { conceptKey: "beatriz-itp", label: "ITP", amount: "19600.00", owner: OwnerCode.BEATRIZ },
  {
    conceptKey: "beatriz-seguros-primer-ano",
    label: "Seguros del primer año",
    amount: "1900.00",
    owner: OwnerCode.BEATRIZ,
  },
];

const LEDGER_ACCOUNTS: ReadonlyArray<{
  code: string;
  name: string;
  ledgerAccountType: LedgerAccountType;
}> = [
  { code: "ASSET.BANK.JOINT", name: "Joint household bank", ledgerAccountType: LedgerAccountType.ASSET },
  {
    code: "ASSET.PROPERTY",
    name: "Property asset (book cost)",
    ledgerAccountType: LedgerAccountType.ASSET,
  },
  {
    code: "LIABILITY.MORTGAGE",
    name: "Mortgage liability",
    ledgerAccountType: LedgerAccountType.LIABILITY,
  },
  { code: "EQUITY.OPENING", name: "Opening equity / clearing", ledgerAccountType: LedgerAccountType.EQUITY },
  { code: "EQUITY.CAPITAL.KEVIN", name: "Kevin recognized capital", ledgerAccountType: LedgerAccountType.EQUITY },
  {
    code: "EQUITY.CAPITAL.BEATRIZ",
    name: "Beatriz recognized capital",
    ledgerAccountType: LedgerAccountType.EQUITY,
  },
  {
    code: "CONTROL.FUNDING.KEVIN",
    name: "Kevin funding control",
    ledgerAccountType: LedgerAccountType.CONTROL,
  },
  {
    code: "CONTROL.FUNDING.BEATRIZ",
    name: "Beatriz funding control",
    ledgerAccountType: LedgerAccountType.CONTROL,
  },
  { code: "EXPENSE.SHARED", name: "Shared household expenses", ledgerAccountType: LedgerAccountType.EXPENSE },
  { code: "INCOME.INFLOW", name: "General inflows", ledgerAccountType: LedgerAccountType.INCOME },
];

async function seedUsers(): Promise<Record<OwnerCode, string>> {
  const users: Record<OwnerCode, string> = {} as Record<OwnerCode, string>;

  for (const row of [
    { code: OwnerCode.KEVIN, displayName: "Kevin", email: KEVIN_PLACEHOLDER_EMAIL },
    { code: OwnerCode.BEATRIZ, displayName: "Beatriz", email: BEATRIZ_PLACEHOLDER_EMAIL },
  ]) {
    const user = await prisma.user.upsert({
      where: { code: row.code },
      create: {
        code: row.code,
        displayName: row.displayName,
        email: row.email,
      },
      update: {
        displayName: row.displayName,
        email: row.email,
      },
    });
    users[row.code] = user.id;
  }

  return users;
}

async function seedProperty(userIds: Record<OwnerCode, string>) {
  const property = await prisma.property.upsert({
    where: { slug: PROPERTY_SLUG },
    create: {
      slug: PROPERTY_SLUG,
      name: "Málaga",
      purchasePrice: new Prisma.Decimal("280000.00"),
      valuation: new Prisma.Decimal("315000.00"),
    },
    update: {
      name: "Málaga",
      purchasePrice: new Prisma.Decimal("280000.00"),
      valuation: new Prisma.Decimal("315000.00"),
    },
  });

  for (const code of [OwnerCode.KEVIN, OwnerCode.BEATRIZ]) {
    await prisma.propertyOwner.upsert({
      where: {
        propertyId_userId: { propertyId: property.id, userId: userIds[code] },
      },
      create: {
        propertyId: property.id,
        userId: userIds[code],
        legalSharePercent: null,
      },
      update: {},
    });
  }

  return property;
}

async function seedCategories(propertyId: string) {
  for (const cat of EXPENSE_CATEGORY_SEED) {
    await prisma.expenseCategory.upsert({
      where: { propertyId_key: { propertyId, key: cat.key } },
      create: {
        propertyId,
        key: cat.key,
        name: cat.name,
        isCapitalEligibleDefault: cat.isCapitalEligibleDefault,
      },
      update: {
        name: cat.name,
        isCapitalEligibleDefault: cat.isCapitalEligibleDefault,
      },
    });
  }

  for (const cat of INCOME_CATEGORY_SEED) {
    await prisma.incomeCategory.upsert({
      where: { propertyId_key: { propertyId, key: cat.key } },
      create: {
        propertyId,
        key: cat.key,
        name: cat.name,
        isDefault: cat.isDefault,
      },
      update: {
        name: cat.name,
        isDefault: cat.isDefault,
      },
    });
  }
}

async function seedAllocationRules(
  propertyId: string,
  userIds: Record<OwnerCode, string>,
) {
  const categories = await prisma.expenseCategory.findMany({
    where: { propertyId },
  });

  for (const category of categories) {
    let rule = await prisma.allocationRule.findFirst({
      where: {
        propertyId,
        expenseCategoryId: category.id,
        effectiveFrom: POLICY_EFFECTIVE,
        effectiveTo: null,
      },
    });

    if (!rule) {
      rule = await prisma.allocationRule.create({
        data: {
          propertyId,
          expenseCategoryId: category.id,
          effectiveFrom: POLICY_EFFECTIVE,
        },
      });
    }

    for (const [owner, pct] of [
      [OwnerCode.KEVIN, "50.00"],
      [OwnerCode.BEATRIZ, "50.00"],
    ] as const) {
      await prisma.allocationRuleShare.upsert({
        where: {
          ruleId_ownerUserId: {
            ruleId: rule.id,
            ownerUserId: userIds[owner],
          },
        },
        create: {
          ruleId: rule.id,
          ownerUserId: userIds[owner],
          sharePercent: new Prisma.Decimal(pct),
        },
        update: {
          sharePercent: new Prisma.Decimal(pct),
        },
      });
    }
  }
}

async function seedAccounts(propertyId: string) {
  const jointBank = await prisma.account.upsert({
    where: { propertyId_code: { propertyId, code: "BANK.JOINT" } },
    create: {
      propertyId,
      scope: AccountScope.BANK,
      code: "BANK.JOINT",
      name: "Joint household account",
      bankAccountKind: "JOINT",
      currency: "EUR",
    },
    update: {
      name: "Joint household account",
    },
  });

  for (const acct of LEDGER_ACCOUNTS) {
    await prisma.account.upsert({
      where: { propertyId_code: { propertyId, code: acct.code } },
      create: {
        propertyId,
        scope: AccountScope.LEDGER,
        code: acct.code,
        name: acct.name,
        ledgerAccountType: acct.ledgerAccountType,
        currency: "EUR",
      },
      update: {
        name: acct.name,
        ledgerAccountType: acct.ledgerAccountType,
      },
    });
  }

  return jointBank;
}

async function seedEqualization(propertyId: string) {
  const existing = await prisma.equalizationPolicy.findFirst({
    where: {
      propertyId,
      policyType: EqualizationPolicyType.MONTHLY_NET_DIFFERENCE,
      effectiveFrom: POLICY_EFFECTIVE,
    },
  });

  if (!existing) {
    await prisma.equalizationPolicy.create({
      data: {
        propertyId,
        policyType: EqualizationPolicyType.MONTHLY_NET_DIFFERENCE,
        status: PolicyRecordStatus.ACTIVE,
        effectiveFrom: POLICY_EFFECTIVE,
        parameters: {
          monthlyDifference: "200.00",
          favoredOwner: "KEVIN",
        },
      },
    });
  }

  for (const kind of [
    ResidualSequenceKind.EQUALIZATION,
    ResidualSequenceKind.CAPITAL_50_50,
    ResidualSequenceKind.EXPENSE_50_50,
  ]) {
    await prisma.residualSequenceState.upsert({
      where: {
        propertyId_sequenceKind: { propertyId, sequenceKind: kind },
      },
      create: {
        propertyId,
        sequenceKind: kind,
        nextRecipient: OwnerCode.KEVIN,
        turnCount: 0,
      },
      update: {
        nextRecipient: OwnerCode.KEVIN,
      },
    });
  }
}

async function seedMortgage(propertyId: string) {
  const existing = await prisma.mortgageLoan.findFirst({
    where: { propertyId },
  });

  if (existing) {
    await prisma.mortgageLoan.update({
      where: { id: existing.id },
      data: {
        initialPrincipal: new Prisma.Decimal("252000.00"),
        annualInterestRate: new Prisma.Decimal("0.020500"),
        termMonths: 360,
        startDate: MORTGAGE_START,
        amortizationMethod: AmortizationMethod.FRENCH,
        paymentDay: null,
        firstInstallmentDate: null,
        monthlyPaymentAmount: null,
        status: MortgageLoanStatus.ACTIVE,
      },
    });
    return existing;
  }

  return prisma.mortgageLoan.create({
    data: {
      propertyId,
      initialPrincipal: new Prisma.Decimal("252000.00"),
      annualInterestRate: new Prisma.Decimal("0.020500"),
      termMonths: 360,
      startDate: MORTGAGE_START,
      amortizationMethod: AmortizationMethod.FRENCH,
      paymentDay: null,
      firstInstallmentDate: null,
      monthlyPaymentAmount: null,
      status: MortgageLoanStatus.ACTIVE,
    },
  });
}

async function seedCapitalConcepts(
  propertyId: string,
  userIds: Record<OwnerCode, string>,
) {
  for (const row of INITIAL_CAPITAL_SEED) {
    const attributedUserId = userIds[row.owner];
    await prisma.capitalConcept.upsert({
      where: {
        propertyId_conceptKey_version: {
          propertyId,
          conceptKey: row.conceptKey,
          version: 1,
        },
      },
      create: {
        propertyId,
        attributedUserId,
        conceptKey: row.conceptKey,
        label: row.label,
        amount: new Prisma.Decimal(row.amount),
        reviewStatus: CapitalReviewStatus.DRAFT,
        contributionKind: CapitalContributionKind.INITIAL_DECLARED,
        isInitialCapital: true,
        version: 1,
        evidenceType: EvidenceType.NONE,
      },
      update: {
        label: row.label,
        amount: new Prisma.Decimal(row.amount),
        attributedUserId,
        // Preserve workflow state on re-seed: only reset if still catalog DRAFT
      },
    });

    const concept = await prisma.capitalConcept.findFirstOrThrow({
      where: {
        propertyId,
        conceptKey: row.conceptKey,
        version: 1,
      },
    });

    if (concept.recognitionJournalEntryId != null) {
      continue;
    }

    await prisma.capitalConcept.updateMany({
      where: {
        id: concept.id,
        recognitionJournalEntryId: null,
        reviewStatus: {
          notIn: [CapitalReviewStatus.POSTED, CapitalReviewStatus.SUPERSEDED],
        },
      },
      data: {
        reviewStatus: CapitalReviewStatus.DRAFT,
      },
    });
  }
}

async function seedImportProfile(propertyId: string) {
  await prisma.bankImportProfile.upsert({
    where: { propertyId_key: { propertyId, key: "es-generic" } },
    create: {
      propertyId,
      key: "es-generic",
      name: "Generic Spanish bank CSV",
      delimiter: ",",
      decimalSeparator: ",",
      columnMapping: {
        bookingDate: "fecha",
        valueDate: "fecha_valor",
        amount: "importe",
        description: "concepto",
        reference: "referencia",
      },
    },
    update: {
      name: "Generic Spanish bank CSV",
    },
  });
}

async function main() {
  const userIds = await seedUsers();
  const property = await seedProperty(userIds);
  await seedCategories(property.id);
  await seedAllocationRules(property.id, userIds);
  await seedAccounts(property.id);
  await seedEqualization(property.id);
  await seedMortgage(property.id);
  await seedCapitalConcepts(property.id, userIds);
  await seedImportProfile(property.id);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });