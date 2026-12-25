import {
  CapitalReviewStatus,
  EvidenceType,
  JournalSourceType,
  OwnerCode,
  Prisma,
} from "@prisma/client";
import { randomUUID } from "node:crypto";
import {
  applyTransition,
  applyT58Supersession,
  createCorrectedVersion,
  type TransitionCommand,
  CapitalTransitionError,
} from "@/domain/capital-lifecycle";
import { prisma } from "@/lib/db";
import {
  evidenceFromInput,
  ownerFromCode,
  toDomainCapitalConcept,
} from "@/lib/capital/domain-mapper";

const conceptInclude = {
  attributedUser: { select: { id: true, code: true } },
  approvals: { include: { approver: { select: { id: true, code: true } } } },
  supersededBy: { select: { id: true } },
} as const;

async function attachRejectedBy<T extends { rejectedByUserId: string | null }>(
  row: T,
): Promise<T & { rejectedBy: { code: OwnerCode } | null }> {
  if (!row.rejectedByUserId) {
    return { ...row, rejectedBy: null };
  }
  const user = await prisma.user.findUnique({
    where: { id: row.rejectedByUserId },
    select: { code: true },
  });
  return { ...row, rejectedBy: user };
}

async function loadConceptForDomain(id: string) {
  const row = await prisma.capitalConcept.findUniqueOrThrow({
    where: { id },
    include: conceptInclude,
  });
  return toDomainCapitalConcept(await attachRejectedBy(row));
}

function equityAccountCodeForOwner(code: OwnerCode): string {
  return code === "KEVIN" ? "EQUITY.CAPITAL.KEVIN" : "EQUITY.CAPITAL.BEATRIZ";
}

async function writeAudit(params: {
  propertyId: string;
  actorUserId: string;
  action: string;
  entityId: string;
  beforeJson?: unknown;
  afterJson?: unknown;
  reason?: string;
}) {
  await prisma.auditLog.create({
    data: {
      propertyId: params.propertyId,
      actorUserId: params.actorUserId,
      action: params.action,
      entityType: "CapitalConcept",
      entityId: params.entityId,
      beforeJson: params.beforeJson as Prisma.InputJsonValue,
      afterJson: params.afterJson as Prisma.InputJsonValue,
      reason: params.reason ?? null,
    },
  });
}

function commandForTransition(
  transitionId: string,
  actorCode: OwnerCode,
  extras: { reason?: string; journalEntryId?: string; newVersionId?: string },
): TransitionCommand {
  const owner = ownerFromCode(actorCode);
  switch (transitionId) {
    case "T-01":
    case "T-02":
    case "T-09":
    case "T-16":
      return { type: transitionId };
    case "T-17":
      return { type: "T-17", approver: owner };
    case "T-26":
      return { type: "T-26", approver: owner };
    case "T-18":
    case "T-25":
      return {
        type: transitionId,
        rejector: owner,
        reason: extras.reason?.trim() ?? "",
      };
    case "T-41":
      return { type: "T-41", journalEntryId: extras.journalEntryId ?? "" };
    case "T-35":
    case "T-42":
    case "T-49":
      return {
        type: transitionId,
        newVersionId: extras.newVersionId ?? "",
      };
    default:
      throw new CapitalTransitionError(transitionId, "Transición no permitida");
  }
}

function assertDualApprovalActor(
  transitionId: string,
  actorCode: OwnerCode,
  existingApprovals: Array<{ approver: { code: OwnerCode } }>,
): void {
  if (transitionId !== "T-17" && transitionId !== "T-26") return;
  if (existingApprovals.some((a) => a.approver.code === actorCode)) {
    throw new CapitalTransitionError(
      transitionId,
      "El mismo copropietario no puede aprobar dos veces",
    );
  }
}

function assertRejectionReason(reason: string | undefined, transitionId: string): string {
  const trimmed = reason?.trim() ?? "";
  if (!trimmed) {
    throw new CapitalTransitionError(transitionId, "El motivo de rechazo es obligatorio");
  }
  return trimmed;
}

async function createRecognitionJournal(params: {
  propertyId: string;
  conceptId: string;
  amount: Prisma.Decimal;
  ownerCode: OwnerCode;
  actorUserId: string;
  entryDate: Date;
  tx: Prisma.TransactionClient;
}): Promise<string> {
  const opening = await params.tx.account.findFirstOrThrow({
    where: { propertyId: params.propertyId, code: "EQUITY.OPENING" },
  });
  const ownerEquity = await params.tx.account.findFirstOrThrow({
    where: {
      propertyId: params.propertyId,
      code: equityAccountCodeForOwner(params.ownerCode),
    },
  });

  const entry = await params.tx.journalEntry.create({
    data: {
      propertyId: params.propertyId,
      entryDate: params.entryDate,
      sourceType: JournalSourceType.CAPITAL_RECOGNITION,
      sourceId: params.conceptId,
      memo: `Reconocimiento capital concepto ${params.conceptId}`,
      postedAt: new Date(),
      postedByUserId: params.actorUserId,
      lines: {
        create: [
          {
            accountId: opening.id,
            debit: params.amount,
            credit: new Prisma.Decimal(0),
            capitalConceptId: params.conceptId,
          },
          {
            accountId: ownerEquity.id,
            debit: new Prisma.Decimal(0),
            credit: params.amount,
            capitalConceptId: params.conceptId,
          },
        ],
      },
    },
  });

  return entry.id;
}

export async function listCapitalConcepts(propertyId: string) {
  const rows = await prisma.capitalConcept.findMany({
    where: { propertyId },
    include: conceptInclude,
    orderBy: [{ conceptKey: "asc" }, { version: "desc" }],
  });
  return Promise.all(
    rows.map(async (row) => ({
      ...row,
      domain: toDomainCapitalConcept(await attachRejectedBy(row)),
    })),
  );
}

export async function createDraftCapitalConcept(params: {
  propertyId: string;
  attributedUserId: string;
  conceptKey: string;
  label: string;
  amount: string;
  paymentDate: string;
  isInitialCapital: boolean;
  actorUserId: string;
}) {
  const amount = new Prisma.Decimal(params.amount);
  const paymentDate = new Date(params.paymentDate);

  return prisma.$transaction(async (tx) => {
    const created = await tx.capitalConcept.create({
      data: {
        propertyId: params.propertyId,
        attributedUserId: params.attributedUserId,
        conceptKey: params.conceptKey,
        label: params.label,
        amount,
        paymentDate,
        isInitialCapital: params.isInitialCapital,
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.NONE,
      },
      include: conceptInclude,
    });

    await writeAudit({
      propertyId: params.propertyId,
      actorUserId: params.actorUserId,
      action: "CAPITAL_CONCEPT_T-00",
      entityId: created.id,
      afterJson: { conceptKey: params.conceptKey, version: 1 },
    });

    return toDomainCapitalConcept(await attachRejectedBy(created));
  });
}

export async function executeCapitalTransition(params: {
  conceptId: string;
  transitionId: string;
  actorUserId: string;
  actorCode: OwnerCode;
  reason?: string;
  evidence?: {
    evidenceType: EvidenceType;
    documentReference?: string | null;
    declarationText?: string | null;
  };
}) {
  return prisma.$transaction(async (tx) => {
    const row = await tx.capitalConcept.findUniqueOrThrow({
      where: { id: params.conceptId },
      include: conceptInclude,
    });

    assertDualApprovalActor(
      params.transitionId,
      params.actorCode,
      row.approvals,
    );

    if (
      params.transitionId === "T-18" ||
      params.transitionId === "T-25"
    ) {
      assertRejectionReason(params.reason, params.transitionId);
    }

    if (params.evidence) {
      await tx.capitalConcept.update({
        where: { id: row.id },
        data: evidenceFromInput(params.evidence),
      });
    }

    if (params.transitionId === "T-41") {
      if (row.recognitionJournalEntryId) {
        throw new CapitalTransitionError("T-41", "Ya contabilizado");
      }
      if (row.reviewStatus !== CapitalReviewStatus.APPROVED) {
        throw new CapitalTransitionError(
          "T-41",
          "Solo se puede contabilizar desde APPROVED",
        );
      }
      const journalId = await createRecognitionJournal({
        propertyId: row.propertyId,
        conceptId: row.id,
        amount: row.amount,
        ownerCode: row.attributedUser.code,
        actorUserId: params.actorUserId,
        entryDate: row.paymentDate ?? new Date(),
        tx,
      });

      const domain = toDomainCapitalConcept(await attachRejectedBy(row));
      const next = applyTransition(
        domain,
        commandForTransition("T-41", params.actorCode, {
          journalEntryId: journalId,
        }),
      );

      await tx.capitalConcept.update({
        where: { id: row.id },
        data: {
          reviewStatus: next.status as CapitalReviewStatus,
          recognitionJournalEntryId: journalId,
        },
      });

      await writeAudit({
        propertyId: row.propertyId,
        actorUserId: params.actorUserId,
        action: "CAPITAL_CONCEPT_T-41",
        entityId: row.id,
        beforeJson: { status: row.reviewStatus },
        afterJson: { status: next.status, journalEntryId: journalId },
      });

      return next;
    }

    const domainRow = await tx.capitalConcept.findUniqueOrThrow({
      where: { id: params.conceptId },
      include: conceptInclude,
    });
    const domain = toDomainCapitalConcept(await attachRejectedBy(domainRow));

    const command = commandForTransition(
      params.transitionId,
      params.actorCode,
      { reason: params.reason },
    );

    if (
      (command.type === "T-18" || command.type === "T-25") &&
      !command.reason.trim()
    ) {
      throw new CapitalTransitionError(
        command.type,
        "El motivo de rechazo es obligatorio",
      );
    }

    const next = applyTransition(domain, command);

    const updateData: Prisma.CapitalConceptUpdateInput = {
      reviewStatus: next.status as CapitalReviewStatus,
    };

    if (command.type === "T-16") {
      Object.assign(updateData, {
        evidenceType: EvidenceType.NONE,
        documentReference: null,
        declarationText: null,
      });
    }

    if (command.type === "T-18" || command.type === "T-25") {
      Object.assign(updateData, {
        rejectionReason: command.reason,
        rejectedAt: new Date(),
        rejectedByUserId: params.actorUserId,
      });
    }

    await tx.capitalConcept.update({
      where: { id: row.id },
      data: updateData,
    });

    if (command.type === "T-17" || command.type === "T-26") {
      await tx.capitalConceptApproval.create({
        data: {
          capitalConceptId: row.id,
          approverUserId: params.actorUserId,
        },
      });
    }

    await writeAudit({
      propertyId: row.propertyId,
      actorUserId: params.actorUserId,
      action: `CAPITAL_CONCEPT_${params.transitionId}`,
      entityId: row.id,
      beforeJson: { status: domain.status },
      afterJson: { status: next.status },
      reason:
        command.type === "T-18" || command.type === "T-25"
          ? command.reason
          : undefined,
    });

    return next;
  });
}

export async function supersedeCapitalConcept(params: {
  conceptId: string;
  actorUserId: string;
}) {
  return prisma.$transaction(async (tx) => {
    const previous = await tx.capitalConcept.findUniqueOrThrow({
      where: { id: params.conceptId },
      include: conceptInclude,
    });

    const domainPrevious = toDomainCapitalConcept(
      await attachRejectedBy(previous),
    );

    const newVersionId = randomUUID();
    const newDomain = createCorrectedVersion({
      newId: newVersionId,
      previous: domainPrevious,
      attributedOwner: domainPrevious.attributedOwner,
      isInitialCapital: domainPrevious.isInitialCapital,
    });

    const superseded = applyT58Supersession(domainPrevious, newVersionId);

    await tx.capitalConcept.update({
      where: { id: previous.id },
      data: {
        reviewStatus: CapitalReviewStatus.SUPERSEDED,
      },
    });

    const created = await tx.capitalConcept.create({
      data: {
        id: newVersionId,
        propertyId: previous.propertyId,
        attributedUserId: previous.attributedUserId,
        conceptKey: previous.conceptKey,
        label: previous.label,
        amount: previous.amount,
        paymentDate: previous.paymentDate,
        isInitialCapital: previous.isInitialCapital,
        contributionKind: previous.contributionKind,
        version: newDomain.version,
        reviewStatus: CapitalReviewStatus.DRAFT,
        evidenceType: EvidenceType.NONE,
        documentReference: null,
        declarationText: null,
        supersedesId: previous.id,
        notes: previous.notes,
      },
      include: conceptInclude,
    });

    await writeAudit({
      propertyId: previous.propertyId,
      actorUserId: params.actorUserId,
      action: "CAPITAL_CONCEPT_T-57_T-58",
      entityId: previous.id,
      beforeJson: { status: domainPrevious.status, id: previous.id },
      afterJson: {
        supersededStatus: superseded.status,
        newVersionId: created.id,
        version: created.version,
      },
    });

    return {
      previous: superseded,
      newConcept: toDomainCapitalConcept(await attachRejectedBy(created)),
    };
  });
}

export async function updateCapitalConceptDraft(params: {
  conceptId: string;
  actorUserId: string;
  paymentDate?: string;
  label?: string;
  evidence?: {
    evidenceType: EvidenceType;
    documentReference?: string | null;
    declarationText?: string | null;
  };
}) {
  const data: Prisma.CapitalConceptUpdateInput = {};
  if (params.paymentDate) {
    data.paymentDate = new Date(params.paymentDate);
  }
  if (params.label) {
    data.label = params.label;
  }
  if (params.evidence) {
    Object.assign(data, evidenceFromInput(params.evidence));
  }

  const updated = await prisma.capitalConcept.update({
    where: { id: params.conceptId },
    data,
    include: conceptInclude,
  });

  await writeAudit({
    propertyId: updated.propertyId,
    actorUserId: params.actorUserId,
    action: "CAPITAL_CONCEPT_UPDATE",
    entityId: updated.id,
    afterJson: data,
  });

  return toDomainCapitalConcept(await attachRejectedBy(updated));
}

export async function prepareConceptForTests(
  conceptId: string,
  paymentDate: string,
  evidence: { evidenceType: EvidenceType; documentReference: string },
) {
  await prisma.capitalConcept.update({
    where: { id: conceptId },
    data: {
      paymentDate: new Date(paymentDate),
      ...evidenceFromInput(evidence),
    },
  });
}

export { loadConceptForDomain };