import type {
  CapitalConcept as DbConcept,
  CapitalConceptApproval,
  EvidenceType,
  OwnerCode,
  User,
} from "@prisma/client";
import type { CapitalConcept } from "@/domain/capital-lifecycle";
import type { Owner } from "@/domain/owners";
import { BEATRIZ, KEVIN } from "@/domain/owners";

type ApprovalWithUser = CapitalConceptApproval & {
  approver: Pick<User, "id" | "code">;
};

type ConceptRow = DbConcept & {
  attributedUser: Pick<User, "id" | "code">;
  approvals?: ApprovalWithUser[];
  supersededBy?: { id: string } | null;
  rejectedBy?: Pick<User, "code"> | null;
};

export function ownerFromCode(code: OwnerCode): Owner {
  return code === "KEVIN" ? KEVIN : BEATRIZ;
}

function hasValidEvidenceOrDeclaration(concept: DbConcept): boolean {
  if (concept.evidenceType === "DOCUMENT") {
    return Boolean(concept.documentReference?.trim());
  }
  if (concept.evidenceType === "DECLARATION") {
    return Boolean(concept.declarationText?.trim());
  }
  return false;
}

function draftFieldsComplete(concept: DbConcept): boolean {
  return Boolean(
    concept.label?.trim() &&
      concept.amount &&
      concept.paymentDate &&
      concept.attributedUserId,
  );
}

export function toDomainCapitalConcept(row: ConceptRow): CapitalConcept {
  const approvals = row.approvals ?? [];
  const kevinApproved = approvals.some((a) => a.approver.code === "KEVIN");
  const beatrizApproved = approvals.some((a) => a.approver.code === "BEATRIZ");

  let firstApprover: Owner | null = null;
  if (approvals.length === 1) {
    firstApprover = ownerFromCode(approvals[0]!.approver.code);
  }

  let rejection: CapitalConcept["rejection"] = null;
  if (row.rejectionReason && row.rejectedBy?.code) {
    rejection = {
      owner: ownerFromCode(row.rejectedBy.code),
      reason: row.rejectionReason,
    };
  }

  return {
    id: row.id,
    version: row.version,
    status: row.reviewStatus as CapitalConcept["status"],
    attributedOwner: ownerFromCode(row.attributedUser.code),
    isInitialCapital: row.isInitialCapital,
    draftFieldsComplete: draftFieldsComplete(row),
    hasValidEvidenceOrDeclaration: hasValidEvidenceOrDeclaration(row),
    kevinApproved,
    beatrizApproved,
    firstApprover,
    rejection,
    recognitionJournalEntryId: row.recognitionJournalEntryId,
    supersededById: row.supersededBy?.id ?? null,
    supersedesId: row.supersedesId,
  };
}

export function evidenceFromInput(input: {
  evidenceType: EvidenceType;
  documentReference?: string | null;
  declarationText?: string | null;
}): Pick<DbConcept, "evidenceType" | "documentReference" | "declarationText"> {
  return {
    evidenceType: input.evidenceType,
    documentReference:
      input.evidenceType === "DOCUMENT"
        ? (input.documentReference?.trim() ?? null)
        : null,
    declarationText:
      input.evidenceType === "DECLARATION"
        ? (input.declarationText?.trim() ?? null)
        : null,
  };
}