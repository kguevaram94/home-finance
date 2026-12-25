"use client";

import { useCallback, useEffect, useState } from "react";

type Loan = {
  id: string;
  initialPrincipal: string;
  annualInterestRate: string;
  termMonths: number;
  monthlyPaymentAmount: string | null;
  paymentDay: number | null;
  firstInstallmentDate: string | null;
  projections: Array<{
    periodIndex: number;
    interestAmount: string;
    principalAmount: string;
    paymentAmount: string;
    closingPrincipal: string;
  }>;
  actuals: Array<{
    periodIndex: number;
    actualAmount: string | null;
    status: string;
  }>;
};

export function MortgageClient() {
  const [loan, setLoan] = useState<Loan | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [monthlyPayment, setMonthlyPayment] = useState("");
  const [paymentDay, setPaymentDay] = useState("");
  const [firstInstallmentDate, setFirstInstallmentDate] = useState("");
  const [actualPeriod, setActualPeriod] = useState("1");
  const [actualInterest, setActualInterest] = useState("430.50");
  const [actualPrincipal, setActualPrincipal] = useState("500.00");

  const load = useCallback(async () => {
    const res = await fetch("/api/mortgage");
    const data = await res.json();
    if (res.ok && data.loan) {
      setLoan(data.loan);
      if (data.loan.monthlyPaymentAmount) {
        setMonthlyPayment(data.loan.monthlyPaymentAmount);
      }
      if (data.loan.paymentDay) setPaymentDay(String(data.loan.paymentDay));
      if (data.loan.firstInstallmentDate) {
        setFirstInstallmentDate(data.loan.firstInstallmentDate);
      }
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function saveConfig(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/mortgage/config", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        monthlyPaymentAmount: monthlyPayment || null,
        paymentDay: paymentDay ? Number(paymentDay) : null,
        firstInstallmentDate: firstInstallmentDate || null,
      }),
    });
    const data = await res.json();
    setMessage(res.ok ? "Configuración guardada" : data.error?.message ?? "Error");
    await load();
  }

  async function generateProjections() {
    const res = await fetch("/api/mortgage/projections/generate", { method: "POST" });
    const data = await res.json();
    setMessage(
      res.ok
        ? `Proyección v${data.scheduleVersion}: ${data.periods} períodos`
        : data.error?.message ?? "Error",
    );
    await load();
  }

  async function recordActual(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/mortgage/installments/actual", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        periodIndex: Number(actualPeriod),
        interestAmount: actualInterest,
        principalAmount: actualPrincipal,
      }),
    });
    const data = await res.json();
    setMessage(
      res.ok
        ? `Cuota real registrada; conceptos DRAFT: ${data.draftCapitalConceptIds?.join(", ")}`
        : data.error?.message ?? "Error",
    );
    await load();
  }

  if (!loan) {
    return <p className="text-sm text-neutral-500">Cargando hipoteca…</p>;
  }

  const ratePct = (Number(loan.annualInterestRate) * 100).toFixed(2);

  return (
    <div className="space-y-8">
      {message ? (
        <p className="rounded-md border px-3 py-2 text-sm">{message}</p>
      ) : null}

      <section className="rounded-lg border p-4 dark:border-neutral-700">
        <h2 className="font-medium">Referencia contractual</h2>
        <p className="mt-2 text-sm">
          Principal {Number(loan.initialPrincipal).toLocaleString("es-ES", { minimumFractionDigits: 2 })}{" "}
          € · Tipo {ratePct.replace(".", ",")} % · Plazo {loan.termMonths} meses
        </p>
      </section>

      <section className="rounded-lg border p-4 dark:border-neutral-700">
        <h2 className="font-medium">Configuración runtime (Q-09)</h2>
        <form className="mt-3 grid gap-2 sm:grid-cols-3" onSubmit={(e) => void saveConfig(e)}>
          <input
            className="rounded border px-2 py-1 text-sm"
            placeholder="Cuota mensual (EUR)"
            value={monthlyPayment}
            onChange={(e) => setMonthlyPayment(e.target.value)}
          />
          <input
            className="rounded border px-2 py-1 text-sm"
            placeholder="Día de pago"
            value={paymentDay}
            onChange={(e) => setPaymentDay(e.target.value)}
          />
          <input
            type="date"
            className="rounded border px-2 py-1 text-sm"
            value={firstInstallmentDate}
            onChange={(e) => setFirstInstallmentDate(e.target.value)}
          />
          <button type="submit" className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white sm:col-span-3">
            Guardar configuración
          </button>
        </form>
        <button
          type="button"
          className="mt-3 rounded border px-3 py-1.5 text-sm"
          onClick={() => void generateProjections()}
        >
          Generar proyección francesa
        </button>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="font-medium">Proyección (tabla)</h2>
          <div className="mt-2 max-h-64 overflow-auto text-xs">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Interés</th>
                  <th>Capital</th>
                  <th>Cuota</th>
                </tr>
              </thead>
              <tbody>
                {loan.projections.slice(0, 24).map((p) => (
                  <tr key={p.periodIndex}>
                    <td>{p.periodIndex}</td>
                    <td>{p.interestAmount}</td>
                    <td>{p.principalAmount}</td>
                    <td>{p.paymentAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 className="font-medium">Cuotas reales (banco)</h2>
          <ul className="mt-2 max-h-64 overflow-auto text-xs">
            {loan.actuals.map((a) => (
              <li key={a.periodIndex}>
                Período {a.periodIndex}: {a.actualAmount ?? "—"} € ({a.status})
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-lg border p-4 dark:border-neutral-700">
        <h2 className="font-medium">Registrar cuota real (EQ-8 + trail)</h2>
        <form className="mt-2 grid gap-2 sm:grid-cols-3" onSubmit={(e) => void recordActual(e)}>
          <input value={actualPeriod} onChange={(e) => setActualPeriod(e.target.value)} placeholder="Período" className="rounded border px-2 py-1 text-sm" />
          <input value={actualInterest} onChange={(e) => setActualInterest(e.target.value)} placeholder="Interés" className="rounded border px-2 py-1 text-sm" />
          <input value={actualPrincipal} onChange={(e) => setActualPrincipal(e.target.value)} placeholder="Capital P" className="rounded border px-2 py-1 text-sm" />
          <button type="submit" className="rounded bg-neutral-800 px-3 py-1.5 text-sm text-white sm:col-span-3">
            Registrar split
          </button>
        </form>
      </section>
    </div>
  );
}