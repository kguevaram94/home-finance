"use client";

import { useCallback, useEffect, useState } from "react";

type Profile = {
  id: string;
  key: string;
  name: string;
};

type PreviewRow = {
  rowIndex: number;
  bookingDate: string;
  amount: string;
  description: string;
  isDuplicate: boolean;
};

type Transaction = {
  id: string;
  bookingDate: string;
  amount: string;
  direction: string;
  description: string | null;
  status: string;
  splits: Array<{ fundingMode: string; amount: string; treatment: string }>;
};

type IncomeCategory = { id: string; key: string; name: string };

type Owner = { id: string; code: string; displayName: string };

export function BankingClient({
  jointBankAccountId,
}: {
  jointBankAccountId: string;
}) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profileId, setProfileId] = useState("");
  const [bankAccountId, setBankAccountId] = useState(jointBankAccountId);
  const [csvText, setCsvText] = useState(
    'fecha,fecha_valor,importe,concepto,referencia\n15/12/2026,15/12/2026,"1500,00",Transferencia Kevin,TRF-001',
  );
  const [preview, setPreview] = useState<PreviewRow[] | null>(null);
  const [overrideDuplicate, setOverrideDuplicate] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<IncomeCategory[]>([]);
  const [owners, setOwners] = useState<Owner[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  const loadMeta = useCallback(async () => {
    const profRes = await fetch("/api/banking/profiles");
    const profData = await profRes.json();
    setProfiles(profData.profiles ?? []);
    if (profData.profiles?.[0]) {
      setProfileId(profData.profiles[0].id);
    }

    const txRes = await fetch("/api/banking/transactions");
    const txData = await txRes.json();
    setTransactions(txData.transactions ?? []);

    const trailRes = await fetch("/api/funding-trails");
    if (trailRes.ok) {
      const trailData = await trailRes.json();
      const list = trailData.trails?.map((t: { owner: Owner }) => t.owner) ?? [];
      const unique = new Map<string, Owner>();
      for (const o of list) unique.set(o.id, o);
      setOwners([...unique.values()]);
    }
  }, []);

  useEffect(() => {
    void loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    async function loadCats() {
      const res = await fetch("/api/banking/transactions");
      const data = await res.json();
      const cats = new Map<string, IncomeCategory>();
      for (const t of data.transactions ?? []) {
        for (const s of t.splits ?? []) {
          if (s.incomeCategory) {
            cats.set(s.incomeCategory.id, s.incomeCategory);
          }
        }
      }
      setIncomeCategories([...cats.values()]);
    }
    void loadCats();
  }, [transactions.length]);

  async function runImport(mode: "preview" | "commit") {
    setMessage(null);
    let accountId = bankAccountId;
    if (!accountId) {
      const seedRes = await fetch("/api/banking/transactions");
      const seedData = await seedRes.json();
      const first = seedData.transactions?.[0]?.bankAccount?.id;
      if (first) {
        accountId = first;
        setBankAccountId(first);
      }
    }
    if (!accountId || !profileId) {
      setMessage("Seleccione perfil. Si es la primera importación, indique UUID de cuenta BANK.JOINT.");
      return;
    }

    const res = await fetch("/api/banking/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bankAccountId: accountId,
        profileId,
        csvText,
        mode,
        overrideDuplicate,
        overrideReason: overrideReason || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error?.message ?? "Error de importación");
      return;
    }
    if (mode === "preview" && data.rows) {
      setPreview(data.rows);
      setMessage(`Vista previa: ${data.rows.length} filas`);
    } else {
      setMessage(
        `Importación: ${data.createdCount} creados, ${data.skippedCount} omitidos`,
      );
      await loadMeta();
    }
  }

  async function classify(txn: Transaction, mode: string, ownerId?: string) {
    const incomeId =
      incomeCategories.find((c) => c.key === "owner_transfer_in")?.id ??
      incomeCategories.find((c) => c.key === "unclassified_inflow")?.id;

    const treatment =
      mode === "owner_inflow" ? "OWNER_TRANSFER_IN" : mode === "income" ? "INCOME" : "EXPENSE";

    const res = await fetch(`/api/banking/transactions/${txn.id}/classify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        splits: [
          {
            amount: txn.amount,
            fundingMode:
              mode === "joint"
                ? "JOINT_POOL"
                : mode === "owner" || mode === "owner_inflow"
                  ? "OWNER"
                  : "UNATTRIBUTED",
            ownerUserId: ownerId ?? null,
            treatment,
            incomeCategoryId: txn.direction === "CREDIT" ? incomeId : null,
          },
        ],
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error?.message ?? "Error al clasificar");
      return;
    }
    setMessage("Movimiento clasificado");
    await loadMeta();
  }

  async function submitExternalPayment(form: FormData) {
    const res = await fetch("/api/banking/external-payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bankAccountId: bankAccountId || jointBankAccountId,
        ownerUserId: form.get("ownerUserId"),
        amount: form.get("amount"),
        bookingDate: form.get("bookingDate"),
        description: form.get("description"),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error?.message ?? "Error pago externo");
      return;
    }
    setMessage("Pago externo registrado (Q-27)");
    await loadMeta();
  }

  return (
    <div className="space-y-10">
      {message ? (
        <p className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900">
          {message}
        </p>
      ) : null}

      <section className="space-y-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
        <h2 className="text-lg font-medium">Importar CSV</h2>
        <label className="block text-sm">
          Perfil
          <select
            className="mt-1 w-full rounded border px-2 py-1 dark:bg-neutral-900"
            value={profileId}
            onChange={(e) => setProfileId(e.target.value)}
          >
            {profiles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.key})
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          UUID cuenta bancaria (BANK.JOINT)
          <input
            className="mt-1 w-full rounded border px-2 py-1 font-mono text-xs dark:bg-neutral-900"
            value={bankAccountId}
            onChange={(e) => setBankAccountId(e.target.value)}
            placeholder="Dejar vacío si ya hay movimientos importados"
          />
        </label>
        <label className="block text-sm">
          CSV
          <textarea
            className="mt-1 h-28 w-full rounded border px-2 py-1 font-mono text-xs dark:bg-neutral-900"
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={overrideDuplicate}
            onChange={(e) => setOverrideDuplicate(e.target.checked)}
          />
          Forzar override de duplicados (auditoría)
        </label>
        {overrideDuplicate ? (
          <input
            className="w-full rounded border px-2 py-1 text-sm dark:bg-neutral-900"
            placeholder="Motivo obligatorio"
            value={overrideReason}
            onChange={(e) => setOverrideReason(e.target.value)}
          />
        ) : null}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white"
            onClick={() => void runImport("preview")}
          >
            Vista previa
          </button>
          <button
            type="button"
            className="rounded border px-3 py-1.5 text-sm"
            onClick={() => void runImport("commit")}
          >
            Confirmar importación
          </button>
        </div>
        {preview ? (
          <table className="mt-2 w-full text-left text-xs">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Importe</th>
                <th>Concepto</th>
                <th>Dup.</th>
              </tr>
            </thead>
            <tbody>
              {preview.map((r) => (
                <tr key={r.rowIndex}>
                  <td>{r.bookingDate}</td>
                  <td>{r.amount}</td>
                  <td>{r.description}</td>
                  <td>{r.isDuplicate ? "Sí" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </section>

      <section className="space-y-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
        <h2 className="text-lg font-medium">Registrar pago externo (Q-27)</h2>
        <form
          className="grid gap-2 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            void submitExternalPayment(new FormData(e.currentTarget));
          }}
        >
          <input name="ownerUserId" placeholder="UUID propietario" className="rounded border px-2 py-1 text-sm" required />
          <input name="amount" placeholder="Importe" className="rounded border px-2 py-1 text-sm" required />
          <input name="bookingDate" type="date" className="rounded border px-2 py-1 text-sm" required />
          <input name="description" placeholder="Descripción" className="rounded border px-2 py-1 text-sm sm:col-span-2" required />
          <button type="submit" className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white sm:col-span-2">
            Registrar
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-medium">Movimientos</h2>
        <ul className="mt-3 space-y-3">
          {transactions.map((t) => (
            <li
              key={t.id}
              className="rounded-lg border border-neutral-200 p-3 text-sm dark:border-neutral-700"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <span>
                  {t.bookingDate} · {t.direction} {t.amount} €
                </span>
                <span className="text-neutral-500">{t.status}</span>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400">{t.description}</p>
              <p className="text-xs text-neutral-500">
                Splits:{" "}
                {t.splits
                  .map((s) => `${s.fundingMode}/${s.treatment} ${s.amount}`)
                  .join("; ")}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="rounded border px-2 py-0.5 text-xs" onClick={() => void classify(t, "unattributed")}>
                  Sin atribuir
                </button>
                <button type="button" className="rounded border px-2 py-0.5 text-xs" onClick={() => void classify(t, "joint")}>
                  Pool conjunto
                </button>
                <button
                  type="button"
                  className="rounded border px-2 py-0.5 text-xs"
                  onClick={() =>
                    void classify(
                      t,
                      "owner_inflow",
                      owners.find((o) => o.code === "KEVIN")?.id,
                    )
                  }
                >
                  Transferencia Kevin (trail)
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}