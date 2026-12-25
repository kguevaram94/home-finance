"use client";

import { useCallback, useEffect, useState } from "react";

type Approval = {
  approver: { id: string; code: string; displayName?: string };
  approvedAt: string;
};

type Concept = {
  id: string;
  conceptKey: string;
  label: string;
  amount: string;
  version: number;
  reviewStatus: string;
  evidenceType: string;
  documentReference: string | null;
  declarationText: string | null;
  paymentDate: string | null;
  attributedUser: { id: string; code: string; displayName: string };
  approvals: Approval[];
  recognitionJournalEntryId: string | null;
  rejectionReason: string | null;
};

const STATUS_LABEL: Record<string, string> = {
  DRAFT: "Borrador",
  PENDING_EVIDENCE: "Pendiente de evidencia",
  PENDING_APPROVAL: "Pendiente de aprobación",
  PARTIALLY_APPROVED: "Aprobación parcial",
  REJECTED: "Rechazado",
  APPROVED: "Aprobado",
  POSTED: "Contabilizado",
  SUPERSEDED: "Sustituido",
};

function statusBadgeClass(status: string): string {
  const base =
    "inline-flex rounded-full px-2 py-0.5 text-xs font-medium";
  switch (status) {
    case "POSTED":
      return `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200`;
    case "APPROVED":
      return `${base} bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200`;
    case "REJECTED":
      return `${base} bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200`;
    case "PARTIALLY_APPROVED":
      return `${base} bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100`;
    default:
      return `${base} bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200`;
  }
}

export function CapitalClient({ currentUserCode }: { currentUserCode: string }) {
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [docRef, setDocRef] = useState<Record<string, string>>({});
  const [declaration, setDeclaration] = useState<Record<string, string>>({});
  const [rejectReason, setRejectReason] = useState<Record<string, string>>({});
  const [paymentDates, setPaymentDates] = useState<Record<string, string>>({});

  async function savePaymentDate(id: string) {
    const paymentDate = paymentDates[id];
    if (!paymentDate) return;
    await fetch(`/api/capital-concepts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentDate }),
    });
    await load();
  }

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/capital-concepts");
    if (!res.ok) {
      setMessage("No se pudieron cargar los conceptos");
      setLoading(false);
      return;
    }
    const data = (await res.json()) as { concepts: Concept[] };
    setConcepts(data.concepts);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function transition(
    id: string,
    transitionId: string,
    extra?: Record<string, unknown>,
  ) {
    setMessage(null);
    const res = await fetch(`/api/capital-concepts/${id}/transition`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transitionId, ...extra }),
    });
    const body = (await res.json()) as { error?: { message?: string } };
    if (!res.ok) {
      setMessage(body.error?.message ?? "Transición rechazada");
      return;
    }
    await load();
  }

  async function supersede(id: string) {
    setMessage(null);
    const res = await fetch(`/api/capital-concepts/${id}/supersede`, {
      method: "POST",
    });
    const body = (await res.json()) as { error?: { message?: string } };
    if (!res.ok) {
      setMessage(body.error?.message ?? "No se pudo crear la versión corregida");
      return;
    }
    await load();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Sesión: <span className="font-medium text-neutral-900 dark:text-neutral-100">{currentUserCode}</span>
        </p>
        <button
          type="button"
          onClick={() => void logout()}
          className="text-sm text-neutral-600 underline hover:text-neutral-900 dark:hover:text-neutral-200"
        >
          Cerrar sesión
        </button>
      </div>
      {message ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {message}
        </p>
      ) : null}
      {loading ? (
        <p className="text-sm text-neutral-500">Cargando…</p>
      ) : (
        <ul className="space-y-6">
          {concepts.map((c) => (
            <li
              key={c.id}
              className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-medium">
                    {c.label}{" "}
                    <span className="text-neutral-500">v{c.version}</span>
                  </h2>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {c.amount} € · {c.attributedUser.displayName} ·{" "}
                    {c.paymentDate ?? "sin fecha"}
                  </p>
                </div>
                <span className={statusBadgeClass(c.reviewStatus)}>
                  {STATUS_LABEL[c.reviewStatus] ?? c.reviewStatus}
                </span>
              </div>

              {(c.reviewStatus === "DRAFT" ||
                c.reviewStatus === "PENDING_EVIDENCE") && (
                <div className="mt-4 space-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                  <label className="block text-xs font-medium text-neutral-500">
                    Fecha de pago
                    <input
                      type="date"
                      value={
                        paymentDates[c.id] ??
                        c.paymentDate ??
                        "2026-10-01"
                      }
                      onChange={(e) =>
                        setPaymentDates((s) => ({
                          ...s,
                          [c.id]: e.target.value,
                        }))
                      }
                      onBlur={() => void savePaymentDate(c.id)}
                      className="mt-1 block rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-700"
                    />
                  </label>
                  <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                    Evidencia o declaración
                  </p>
                  <input
                    placeholder="Referencia documental"
                    value={docRef[c.id] ?? c.documentReference ?? ""}
                    onChange={(e) =>
                      setDocRef((s) => ({ ...s, [c.id]: e.target.value }))
                    }
                    className="w-full rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-950"
                  />
                  <textarea
                    placeholder="Texto de declaración excepcional (sin documento)"
                    value={declaration[c.id] ?? c.declarationText ?? ""}
                    onChange={(e) =>
                      setDeclaration((s) => ({ ...s, [c.id]: e.target.value }))
                    }
                    className="w-full rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-950"
                    rows={2}
                  />
                  <EvidenceButtons
                    concept={c}
                    docRef={docRef[c.id]}
                    declaration={declaration[c.id]}
                    onTransition={transition}
                  />
                </div>
              )}

              {c.reviewStatus === "PENDING_APPROVAL" ||
              c.reviewStatus === "PARTIALLY_APPROVED" ? (
                <div className="mt-4 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                  <p className="text-xs text-neutral-500">
                    Aprobaciones:{" "}
                    {c.approvals.length === 0
                      ? "ninguna"
                      : c.approvals
                          .map((a) => a.approver.code)
                          .join(", ")}
                  </p>
                  <ApproveRejectControls
                    concept={c}
                    rejectReason={rejectReason[c.id] ?? ""}
                    onRejectReason={(v: string) =>
                      setRejectReason((s) => ({ ...s, [c.id]: v }))
                    }
                    onTransition={transition}
                  />
                </div>
              ) : null}

              {c.reviewStatus === "APPROVED" ? (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                  <button
                    type="button"
                    className="rounded bg-emerald-700 px-3 py-1.5 text-sm text-white hover:bg-emerald-800"
                    onClick={() => void transition(c.id, "T-41")}
                  >
                    Contabilizar (POSTED)
                  </button>
                  <button
                    type="button"
                    className="rounded border border-neutral-300 px-3 py-1.5 text-sm dark:border-neutral-600"
                    onClick={() => void supersede(c.id)}
                  >
                    Crear versión corregida
                  </button>
                </div>
              ) : null}

              {(c.reviewStatus === "REJECTED" || c.reviewStatus === "POSTED") && (
                <div className="mt-4 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                  <button
                    type="button"
                    className="rounded border border-neutral-300 px-3 py-1.5 text-sm dark:border-neutral-600"
                    onClick={() => void supersede(c.id)}
                  >
                    Crear versión corregida
                  </button>
                </div>
              )}

              {c.rejectionReason ? (
                <p className="mt-2 text-sm text-red-700 dark:text-red-300">
                  Motivo de rechazo: {c.rejectionReason}
                </p>
              ) : null}

              {c.recognitionJournalEntryId ? (
                <p className="mt-2 text-xs text-neutral-500">
                  Asiento: {c.recognitionJournalEntryId}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EvidenceButtons({
  concept: c,
  docRef,
  declaration,
  onTransition,
}: {
  concept: Concept;
  docRef?: string;
  declaration?: string;
  onTransition: (
    id: string,
    tid: string,
    extra?: Record<string, unknown>,
  ) => Promise<void>;
}) {
  const evidenceDoc =
    docRef?.trim() ?
      {
        evidenceType: "DOCUMENT",
        documentReference: docRef.trim(),
      }
    : null;
  const evidenceDecl =
    declaration?.trim() ?
      {
        evidenceType: "DECLARATION",
        declarationText: declaration.trim(),
      }
    : null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-1 text-xs dark:border-neutral-600"
        onClick={() => void onTransition(c.id, "T-01")}
      >
        Enviar a pendiente de evidencia
      </button>
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-1 text-xs dark:border-neutral-600"
        onClick={() =>
          void onTransition(c.id, "T-02", {
            evidence: evidenceDoc ?? evidenceDecl,
          })
        }
      >
        Evidencia lista → aprobación
      </button>
    </div>
  );
}

function ApproveRejectControls({
  concept: c,
  rejectReason,
  onRejectReason,
  onTransition,
}: {
  concept: Concept;
  rejectReason: string;
  onRejectReason: (v: string) => void;
  onTransition: (
    id: string,
    tid: string,
    extra?: Record<string, unknown>,
  ) => Promise<void>;
}) {
  const tidApprove =
    c.reviewStatus === "PENDING_APPROVAL" ? "T-17" : "T-26";
  const tidReject =
    c.reviewStatus === "PENDING_APPROVAL" ? "T-18" : "T-25";

  return (
    <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end">
      <button
        type="button"
        className="rounded bg-neutral-900 px-3 py-1.5 text-sm text-white dark:bg-neutral-100 dark:text-neutral-900"
        onClick={() => void onTransition(c.id, tidApprove)}
      >
        Aprobar
      </button>
      <input
        placeholder="Motivo de rechazo"
        value={rejectReason}
        onChange={(e) => onRejectReason(e.target.value)}
        className="min-w-[12rem] flex-1 rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-700"
      />
      <button
        type="button"
        className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-800 dark:border-red-800"
        onClick={() =>
          void onTransition(c.id, tidReject, { reason: rejectReason })
        }
      >
        Rechazar
      </button>
    </div>
  );
}