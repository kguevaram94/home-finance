import {
  CapitalReviewStatus,
  EvidenceType,
  OwnerCode,
  Prisma,
  PrismaClient,
} from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CapitalTransitionError } from "@/domain/capital-lifecycle";
import {
  executeCapitalTransition,
  supersedeCapitalConcept,
} from "@/services/capital-concept.service";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

async function users(): Promise<Record<OwnerCode, { id: string }>> {
  const rows = await prisma!.user.findMany();
  const map = {} as Record<OwnerCode, { id: string }>;
  for (const u of rows) {
    map[u.code] = { id: u.id };
  }
  return map;
}

describe.runIf(Boolean(databaseUrl))("capital lifecycle integration", () => {
  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    execSync("npm run db:seed", { stdio: "pipe", env: process.env });
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("happy path DRAFT → POSTED with balanced journal on T-41 only", async () => {
    const u = await users();
    const property = await prisma!.property.findFirstOrThrow();
    const concept = await prisma!.capitalConcept.create({
      data: {
        propertyId: property.id,
        attributedUserId: u.KEVIN.id,
        conceptKey: `test-happy-${Date.now()}`,
        label: "Test capital",
        amount: "100.00",
        paymentDate: new Date("2026-09-01"),
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.DOCUMENT,
        documentReference: "FACT-001",
        isInitialCapital: true,
      },
    });

    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-02",
      actorUserId: u.KEVIN.id,
      actorCode: "KEVIN",
    });

    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-17",
      actorUserId: u.KEVIN.id,
      actorCode: "KEVIN",
    });

    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-26",
      actorUserId: u.BEATRIZ.id,
      actorCode: "BEATRIZ",
    });

    const beforeJournals = await prisma!.journalEntry.count();
    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-41",
      actorUserId: u.KEVIN.id,
      actorCode: "KEVIN",
    });
    const afterJournals = await prisma!.journalEntry.count();
    expect(afterJournals - beforeJournals).toBe(1);

    const posted = await prisma!.capitalConcept.findUniqueOrThrow({
      where: { id: concept.id },
    });
    expect(posted.reviewStatus).toBe("POSTED");
    expect(posted.recognitionJournalEntryId).not.toBeNull();

    const lines = await prisma!.journalLine.findMany({
      where: { journalEntryId: posted.recognitionJournalEntryId! },
    });
    const debits = lines.reduce(
      (s, l) => s.plus(l.debit),
      new Prisma.Decimal(0),
    );
    const credits = lines.reduce(
      (s, l) => s.plus(l.credit),
      new Prisma.Decimal(0),
    );
    expect(debits.toFixed(2)).toBe(credits.toFixed(2));
    expect(debits.toFixed(2)).toBe("100.00");
  });

  it("rejects same owner double approval on second slot", async () => {
    const u = await users();
    const property = await prisma!.property.findFirstOrThrow();
    const concept = await prisma!.capitalConcept.create({
      data: {
        propertyId: property.id,
        attributedUserId: u.KEVIN.id,
        conceptKey: `test-double-${Date.now()}`,
        label: "Double approve",
        amount: "50.00",
        paymentDate: new Date("2026-09-01"),
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.DOCUMENT,
        documentReference: "DOC",
        isInitialCapital: true,
      },
    });

    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-02",
      actorUserId: u.KEVIN.id,
      actorCode: "KEVIN",
    });
    await executeCapitalTransition({
      conceptId: concept.id,
      transitionId: "T-17",
      actorUserId: u.KEVIN.id,
      actorCode: "KEVIN",
    });

    await expect(
      executeCapitalTransition({
        conceptId: concept.id,
        transitionId: "T-26",
        actorUserId: u.KEVIN.id,
        actorCode: "KEVIN",
      }),
    ).rejects.toBeInstanceOf(CapitalTransitionError);
  });

  it("rejects prohibited direct post from DRAFT", async () => {
    const u = await users();
    const property = await prisma!.property.findFirstOrThrow();
    const concept = await prisma!.capitalConcept.create({
      data: {
        propertyId: property.id,
        attributedUserId: u.BEATRIZ.id,
        conceptKey: `test-t06-${Date.now()}`,
        label: "Illegal post",
        amount: "10.00",
        paymentDate: new Date("2026-09-01"),
        evidenceType: EvidenceType.DOCUMENT,
        documentReference: "X",
        isInitialCapital: true,
      },
    });

    await expect(
      executeCapitalTransition({
        conceptId: concept.id,
        transitionId: "T-06",
        actorUserId: u.BEATRIZ.id,
        actorCode: "BEATRIZ",
      }),
    ).rejects.toBeInstanceOf(CapitalTransitionError);
  });

  it("supersedes POSTED without mutating journal lines", async () => {
    const u = await users();
    const property = await prisma!.property.findFirstOrThrow();
    const concept = await prisma!.capitalConcept.create({
      data: {
        propertyId: property.id,
        attributedUserId: u.KEVIN.id,
        conceptKey: `test-super-${Date.now()}`,
        label: "Supersede posted",
        amount: "75.00",
        paymentDate: new Date("2026-09-01"),
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.DOCUMENT,
        documentReference: "DOC2",
        isInitialCapital: true,
      },
    });

    for (const step of [
      { t: "T-02", actor: "KEVIN" as const },
      { t: "T-17", actor: "KEVIN" as const },
      { t: "T-26", actor: "BEATRIZ" as const },
      { t: "T-41", actor: "KEVIN" as const },
    ]) {
      await executeCapitalTransition({
        conceptId: concept.id,
        transitionId: step.t,
        actorUserId: u[step.actor].id,
        actorCode: step.actor,
      });
    }

    const posted = await prisma!.capitalConcept.findUniqueOrThrow({
      where: { id: concept.id },
    });
    const journalId = posted.recognitionJournalEntryId!;
    const linesBefore = await prisma!.journalLine.findMany({
      where: { journalEntryId: journalId },
    });

    const { newConcept } = await supersedeCapitalConcept({
      conceptId: concept.id,
      actorUserId: u.KEVIN.id,
    });

    const linesAfter = await prisma!.journalLine.findMany({
      where: { journalEntryId: journalId },
    });
    expect(linesAfter).toHaveLength(linesBefore.length);
    expect(
      linesAfter.every(
        (l, i) =>
          l.debit.toFixed(2) === linesBefore[i]!.debit.toFixed(2) &&
          l.credit.toFixed(2) === linesBefore[i]!.credit.toFixed(2),
      ),
    ).toBe(true);
    expect(newConcept.status).toBe("DRAFT");
    expect(newConcept.version).toBe(2);
  });
});