import { describe, expect, it } from "vitest";
import { BEATRIZ, KEVIN } from "../owners";
import {
  applyTransition,
  assertProhibitedTransition,
  CapitalTransitionError,
  createCapitalConcept,
  createCorrectedVersion,
  DIRECTED_TRANSITIONS,
  transitionDefinition,
  applyT58Supersession,
} from "../capital-lifecycle";

const baseDraft = () =>
  createCapitalConcept({
    id: "c1",
    attributedOwner: KEVIN,
    isInitialCapital: true,
  });

function readyDraft() {
  return {
    ...baseDraft(),
    draftFieldsComplete: true,
    hasValidEvidenceOrDeclaration: true,
  };
}

describe("transition matrix T-01..T-56", () => {
  const allowed = new Set([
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
  ]);

  it("defines 56 directed pairs with exact allowed set", () => {
    expect(DIRECTED_TRANSITIONS).toHaveLength(56);
    const ids = DIRECTED_TRANSITIONS.map((t) => t.id);
    for (let i = 1; i <= 56; i += 1) {
      expect(ids).toContain(`T-${String(i).padStart(2, "0")}`);
    }
    for (const edge of DIRECTED_TRANSITIONS) {
      expect(edge.allowed).toBe(allowed.has(edge.id));
    }
  });

  it("maps representative transitions to expected from/to", () => {
    expect(transitionDefinition("T-01")).toMatchObject({
      from: "DRAFT",
      to: "PENDING_EVIDENCE",
      allowed: true,
    });
    expect(transitionDefinition("T-06")).toMatchObject({
      from: "DRAFT",
      to: "POSTED",
      allowed: false,
    });
    expect(transitionDefinition("T-50")?.from).toBe("SUPERSEDED");
  });

  it.each([
    "T-03",
    "T-04",
    "T-05",
    "T-06",
    "T-07",
    "T-08",
    "T-10",
    "T-19",
    "T-20",
    "T-29",
    "T-43",
    "T-50",
  ])("rejects prohibited %s", (id) => {
    expect(() => assertProhibitedTransition(id)).toThrow(CapitalTransitionError);
  });
});

describe("allowed transition guards", () => {
  it("T-00 creates DRAFT concept", () => {
    const c = baseDraft();
    expect(c.status).toBe("DRAFT");
    expect(c.kevinApproved).toBe(false);
  });

  it("T-17 then T-26 dual approval requires distinct owners", () => {
    let c = readyDraft();
    c = applyTransition(c, { type: "T-02" });
    c = applyTransition(c, { type: "T-17", approver: KEVIN });
    expect(c.status).toBe("PARTIALLY_APPROVED");
    expect(() =>
      applyTransition(c, { type: "T-26", approver: KEVIN }),
    ).toThrow(CapitalTransitionError);
    c = applyTransition(c, { type: "T-26", approver: BEATRIZ });
    expect(c.status).toBe("APPROVED");
    expect(c.kevinApproved && c.beatrizApproved).toBe(true);
  });

  it("T-41 posts only from APPROVED with journal id", () => {
    let c = readyDraft();
    c = applyTransition(c, { type: "T-02" });
    c = applyTransition(c, { type: "T-17", approver: KEVIN });
    c = applyTransition(c, { type: "T-26", approver: BEATRIZ });
    c = applyTransition(c, { type: "T-41", journalEntryId: "je-1" });
    expect(c.status).toBe("POSTED");
    expect(c.recognitionJournalEntryId).toBe("je-1");
  });

  it("T-57 corrected version does not inherit approvals", () => {
    let previous = readyDraft();
    previous = applyTransition(previous, { type: "T-02" });
    previous = applyTransition(previous, { type: "T-17", approver: KEVIN });
    previous = applyTransition(previous, {
      type: "T-25",
      rejector: BEATRIZ,
      reason: "amount",
    });
    const next = createCorrectedVersion({
      newId: "c2",
      previous,
      attributedOwner: KEVIN,
      isInitialCapital: true,
    });
    expect(next.status).toBe("DRAFT");
    expect(next.kevinApproved).toBe(false);
    expect(next.hasValidEvidenceOrDeclaration).toBe(false);
    expect(next.supersedesId).toBe("c1");
  });

  it("T-58 supersession preserves posted entry id on old version", () => {
    let posted = readyDraft();
    posted = applyTransition(posted, { type: "T-02" });
    posted = applyTransition(posted, { type: "T-17", approver: KEVIN });
    posted = applyTransition(posted, { type: "T-26", approver: BEATRIZ });
    posted = applyTransition(posted, { type: "T-41", journalEntryId: "je-posted" });
    const superseded = applyT58Supersession(posted, "c-new");
    expect(superseded.status).toBe("SUPERSEDED");
    expect(superseded.recognitionJournalEntryId).toBe("je-posted");
  });
});

describe("exhaustive prohibited transition enforcement", () => {
  it("throws for every prohibited edge id T-03..T-56 except allowed", () => {
    const allowed = new Set([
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
    ]);
    const prohibited = DIRECTED_TRANSITIONS.filter((t) => !t.allowed);
    expect(prohibited.length).toBe(44);
    for (const edge of prohibited) {
      expect(allowed.has(edge.id)).toBe(false);
      expect(() => assertProhibitedTransition(edge.id)).toThrow(
        CapitalTransitionError,
      );
    }
  });
});