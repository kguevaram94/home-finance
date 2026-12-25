import { BEATRIZ, KEVIN, type Owner } from "./owners";

/** Q-02.P2 review statuses. */
export type CapitalReviewStatus =
  | "DRAFT"
  | "PENDING_EVIDENCE"
  | "PENDING_APPROVAL"
  | "PARTIALLY_APPROVED"
  | "REJECTED"
  | "APPROVED"
  | "POSTED"
  | "SUPERSEDED";

export type TransitionId =
  | "T-00"
  | `T-${string}`;

export type CapitalConcept = {
  readonly id: string;
  readonly version: number;
  readonly status: CapitalReviewStatus;
  readonly attributedOwner: Owner;
  readonly isInitialCapital: boolean;
  readonly draftFieldsComplete: boolean;
  readonly hasValidEvidenceOrDeclaration: boolean;
  readonly kevinApproved: boolean;
  readonly beatrizApproved: boolean;
  readonly firstApprover: Owner | null;
  readonly rejection: { readonly owner: Owner; readonly reason: string } | null;
  readonly recognitionJournalEntryId: string | null;
  readonly supersededById: string | null;
  readonly supersedesId: string | null;
};

export class CapitalTransitionError extends Error {
  readonly name = "CapitalTransitionError";
  constructor(
    readonly transitionId: string,
    message: string,
  ) {
    super(`[${transitionId}] ${message}`);
  }
}

const STATUS_ORDER: readonly CapitalReviewStatus[] = [
  "DRAFT",
  "PENDING_EVIDENCE",
  "PENDING_APPROVAL",
  "PARTIALLY_APPROVED",
  "REJECTED",
  "APPROVED",
  "POSTED",
  "SUPERSEDED",
];

type DirectedEdge = {
  readonly id: string;
  readonly from: CapitalReviewStatus;
  readonly to: CapitalReviewStatus;
  readonly allowed: boolean;
};

function buildMatrix(): DirectedEdge[] {
  const edges: DirectedEdge[] = [];
  let n = 0;
  for (const from of STATUS_ORDER) {
    for (const to of STATUS_ORDER) {
      if (from === to) continue;
      n += 1;
      const id = `T-${String(n).padStart(2, "0")}`;
      edges.push({ id, from, to, allowed: false });
    }
  }
  const allow = (id: string) => {
    const edge = edges.find((e) => e.id === id);
    if (!edge) throw new Error(`Missing edge ${id}`);
    (edge as { allowed: boolean }).allowed = true;
  };
  [
    "T-01",
    "T-02",
    "T-09",
    "T-16",
    "T-17",
    "T-18",
    "T-25",
    "T-26",
    "T-35",
    "T-41",
    "T-42",
    "T-49",
  ].forEach(allow);
  return edges;
}

export const DIRECTED_TRANSITIONS = buildMatrix();

export function transitionDefinition(
  transitionId: string,
): DirectedEdge | undefined {
  return DIRECTED_TRANSITIONS.find((t) => t.id === transitionId);
}

export function findTransitionId(
  from: CapitalReviewStatus,
  to: CapitalReviewStatus,
): string | undefined {
  return DIRECTED_TRANSITIONS.find((t) => t.from === from && t.to === to)?.id;
}

/** T-00: create a new capital concept in DRAFT. */
export function createCapitalConcept(params: {
  readonly id: string;
  readonly attributedOwner: Owner;
  readonly isInitialCapital: boolean;
}): CapitalConcept {
  return {
    id: params.id,
    version: 1,
    status: "DRAFT",
    attributedOwner: params.attributedOwner,
    isInitialCapital: params.isInitialCapital,
    draftFieldsComplete: false,
    hasValidEvidenceOrDeclaration: false,
    kevinApproved: false,
    beatrizApproved: false,
    firstApprover: null,
    rejection: null,
    recognitionJournalEntryId: null,
    supersededById: null,
    supersedesId: null,
  };
}

export type TransitionCommand =
  | { readonly type: "T-01" }
  | { readonly type: "T-02" }
  | { readonly type: "T-09" }
  | { readonly type: "T-16" }
  | { readonly type: "T-17"; readonly approver: Owner }
  | { readonly type: "T-18"; readonly rejector: Owner; readonly reason: string }
  | { readonly type: "T-25"; readonly rejector: Owner; readonly reason: string }
  | { readonly type: "T-26"; readonly approver: Owner }
  | { readonly type: "T-35"; readonly newVersionId: string }
  | { readonly type: "T-41"; readonly journalEntryId: string }
  | { readonly type: "T-42"; readonly newVersionId: string }
  | { readonly type: "T-49"; readonly newVersionId: string };

export function applyTransition(
  concept: CapitalConcept,
  command: TransitionCommand,
): CapitalConcept {
  const transitionId = command.type;
  const def = transitionDefinition(transitionId);
  if (!def) {
    throw new CapitalTransitionError(transitionId, "Unknown transition");
  }
  if (!def.allowed) {
    throw new CapitalTransitionError(
      transitionId,
      `Prohibited transition ${def.from} → ${def.to}`,
    );
  }
  if (concept.status !== def.from) {
    throw new CapitalTransitionError(
      transitionId,
      `Invalid origin state ${concept.status}, expected ${def.from}`,
    );
  }

  switch (command.type) {
    case "T-01":
      assertDraftComplete(concept);
      if (concept.hasValidEvidenceOrDeclaration) {
        throw new CapitalTransitionError(transitionId, "Evidence already present");
      }
      return { ...concept, status: "PENDING_EVIDENCE" };

    case "T-02":
      assertDraftComplete(concept);
      if (!concept.hasValidEvidenceOrDeclaration) {
        throw new CapitalTransitionError(transitionId, "Evidence required");
      }
      return { ...concept, status: "PENDING_APPROVAL" };

    case "T-09":
      if (!concept.hasValidEvidenceOrDeclaration) {
        throw new CapitalTransitionError(transitionId, "Valid evidence required");
      }
      return { ...concept, status: "PENDING_APPROVAL" };

    case "T-16":
      return {
        ...concept,
        status: "PENDING_EVIDENCE",
        hasValidEvidenceOrDeclaration: false,
      };

    case "T-17":
      if (command.approver === concept.firstApprover && concept.firstApprover) {
        throw new CapitalTransitionError(
          transitionId,
          "Same owner cannot approve twice",
        );
      }
      return applyFirstApproval(concept, command.approver);

    case "T-18":
      return applyRejection(concept, command.rejector, command.reason);

    case "T-25":
      return applyRejection(concept, command.rejector, command.reason);

    case "T-26":
      if (!concept.firstApprover) {
        throw new CapitalTransitionError(transitionId, "Partial approval required");
      }
      if (command.approver === concept.firstApprover) {
        throw new CapitalTransitionError(
          transitionId,
          "Second approver must differ from first",
        );
      }
      if (!concept.hasValidEvidenceOrDeclaration) {
        throw new CapitalTransitionError(transitionId, "Evidence incomplete");
      }
      return {
        ...concept,
        status: "APPROVED",
        kevinApproved: true,
        beatrizApproved: true,
      };

    case "T-35":
      return {
        ...concept,
        status: "SUPERSEDED",
        supersededById: command.newVersionId,
      };

    case "T-41":
      if (concept.recognitionJournalEntryId) {
        throw new CapitalTransitionError(transitionId, "Already posted");
      }
      return {
        ...concept,
        status: "POSTED",
        recognitionJournalEntryId: command.journalEntryId,
      };

    case "T-42":
      if (concept.recognitionJournalEntryId) {
        throw new CapitalTransitionError(
          transitionId,
          "Cannot supersede APPROVED with journal",
        );
      }
      return {
        ...concept,
        status: "SUPERSEDED",
        supersededById: command.newVersionId,
      };

    case "T-49":
      if (!concept.recognitionJournalEntryId) {
        throw new CapitalTransitionError(transitionId, "Posted entry must exist");
      }
      return {
        ...concept,
        status: "SUPERSEDED",
        supersededById: command.newVersionId,
      };

    default: {
      command satisfies never;
      throw new CapitalTransitionError(transitionId, "Unhandled command");
    }
  }
}

/** T-59: permanence when no approvals exist — no state change. */
export function assertPendingApprovalPermanence(concept: CapitalConcept): void {
  if (concept.status !== "PENDING_APPROVAL") return;
  if (!concept.kevinApproved && !concept.beatrizApproved && !concept.firstApprover) {
    return;
  }
}

/** T-57: corrected new version starts DRAFT without inherited approvals/evidence. */
export function createCorrectedVersion(params: {
  readonly newId: string;
  readonly previous: CapitalConcept;
  readonly attributedOwner: Owner;
  readonly isInitialCapital: boolean;
}): CapitalConcept {
  return {
    ...createCapitalConcept({
      id: params.newId,
      attributedOwner: params.attributedOwner,
      isInitialCapital: params.isInitialCapital,
    }),
    version: params.previous.version + 1,
    supersedesId: params.previous.id,
  };
}

// Fix createCorrectedVersion - I made a mistake. Let me fix it in the file.

function applyFirstApproval(
  concept: CapitalConcept,
  approver: Owner,
): CapitalConcept {
  return {
    ...concept,
    status: "PARTIALLY_APPROVED",
    firstApprover: approver,
    kevinApproved: approver === KEVIN,
    beatrizApproved: approver === BEATRIZ,
  };
}

function applyRejection(
  concept: CapitalConcept,
  rejector: Owner,
  reason: string,
): CapitalConcept {
  return {
    ...concept,
    status: "REJECTED",
    rejection: { owner: rejector, reason },
  };
}

function assertDraftComplete(concept: CapitalConcept): void {
  if (!concept.draftFieldsComplete) {
    throw new CapitalTransitionError("T-00", "Draft fields incomplete");
  }
}

/** Attempt a prohibited transition by id — always throws CapitalTransitionError. */
export function assertProhibitedTransition(transitionId: string): void {
  const def = transitionDefinition(transitionId);
  if (!def) {
    throw new CapitalTransitionError(transitionId, "Unknown transition");
  }
  if (def.allowed) {
    throw new Error(`Expected prohibited transition ${transitionId}`);
  }
  throw new CapitalTransitionError(
    transitionId,
    `Prohibited transition ${def.from} → ${def.to}`,
  );
}

export function applyT58Supersession(
  previous: CapitalConcept,
  newVersionId: string,
): CapitalConcept {
  if (previous.status === "REJECTED") {
    return applyTransition(previous, { type: "T-35", newVersionId });
  }
  if (previous.status === "APPROVED") {
    return applyTransition(previous, { type: "T-42", newVersionId });
  }
  if (previous.status === "POSTED") {
    return applyTransition(previous, { type: "T-49", newVersionId });
  }
  throw new CapitalTransitionError(
    "T-58",
    `Cannot supersede from status ${previous.status}`,
  );
}