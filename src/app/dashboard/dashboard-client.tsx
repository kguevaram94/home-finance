"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatEurEs } from "@/lib/format";

type Overview = {
  capitalEqualization: {
    recognizedPosted: { kevin: string; beatriz: string };
    equalizationGapG: {
      beatrizFavorAmount: string;
      progressPercent: string;
      monthlyDTarget: string;
    };
    fundingTrails: {
      kevin: { openRemaining: string };
      beatriz: { openRemaining: string };
    };
  };
  bookVsMarketEquity: {
    labels: { book: string; market: string };
    purchasePrice: string;
    latestMarketValuation: string | null;
    bookEquityNet: string;
    marketEquityNet: string | null;
    mortgageRemainingPrincipal: string;
  };
  monthlyCashflow: {
    months: {
      month: string;
      totalInflow: string;
      totalOutflow: string;
    }[];
  };
  mortgageProgress: {
    cumulativeActual: { interest: string; principal: string };
    cumulativeProjectionToSample: { interest: string; principal: string };
    projectionScheduleSample: { periodIndex: number; principal: string }[];
  };
  expenseSettlement: {
    netBeatrizOwesKevin: string;
    interpretation: string;
  };
};

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
      <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

export function DashboardClient() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void fetch("/api/reports/overview")
      .then(async (r) => {
        if (!r.ok) {
          const body = (await r.json()) as { error?: { message?: string } };
          throw new Error(body.error?.message ?? "Error al cargar informes");
        }
        return r.json() as Promise<{ data: Overview }>;
      })
      .then((json) => setData(json.data))
      .catch((e: unknown) =>
        setError(e instanceof Error ? e.message : "Error desconocido"),
      );
  }, []);

  if (error) {
    return (
      <p className="text-sm text-red-600" role="alert">
        {error}
      </p>
    );
  }
  if (!data) {
    return (
      <p className="text-sm text-neutral-500">Cargando panel de control…</p>
    );
  }

  const cap = data.capitalEqualization;
  const capitalChart = [
    { name: "Kevin", posted: Number(cap.recognizedPosted.kevin) },
    { name: "Beatriz", posted: Number(cap.recognizedPosted.beatriz) },
  ];

  const cashflowChart = data.monthlyCashflow.months.map((m) => ({
    month: m.month,
    entradas: Number(m.totalInflow),
    salidas: Number(m.totalOutflow),
  }));

  const mortgageChart = data.mortgageProgress.projectionScheduleSample.map(
    (p) => ({
      periodo: p.periodIndex,
      capitalProyeccion: Number(p.principal),
    }),
  );

  const equity = data.bookVsMarketEquity;

  return (
    <div className="space-y-10">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label="Capital reconocido (Kevin)"
          value={formatEurEs(cap.recognizedPosted.kevin)}
        />
        <Kpi
          label="Capital reconocido (Beatriz)"
          value={formatEurEs(cap.recognizedPosted.beatriz)}
        />
        <Kpi
          label="Hueco G (a favor Beatriz)"
          value={formatEurEs(cap.equalizationGapG.beatrizFavorAmount)}
        />
        <Kpi
          label="D objetivo mensual"
          value={formatEurEs(cap.equalizationGapG.monthlyDTarget)}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
          <h2 className="text-lg font-semibold">Capital reconocido (POSTED)</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={capitalChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={(v) => formatEurEs(String(v))} />
                <Tooltip
                  formatter={(v: number) => formatEurEs(String(v))}
                />
                <Bar dataKey="posted" name="Reconocido" fill="#171717" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-neutral-500">
            Progreso igualación G: {cap.equalizationGapG.progressPercent} %
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
            <h2 className="text-sm font-semibold">{equity.labels.book}</h2>
            <p className="mt-2 text-xl font-semibold tabular-nums">
              {formatEurEs(equity.bookEquityNet)}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Precio compra {formatEurEs(equity.purchasePrice)} − hipoteca
              pendiente {formatEurEs(equity.mortgageRemainingPrincipal)}
            </p>
          </div>
          <div className="rounded-lg border border-dashed border-neutral-300 p-4 dark:border-neutral-600">
            <h2 className="text-sm font-semibold">{equity.labels.market}</h2>
            <p className="mt-2 text-xl font-semibold tabular-nums">
              {equity.marketEquityNet !== null
                ? formatEurEs(equity.marketEquityNet)
                : "Sin valoración opcional"}
            </p>
            {equity.latestMarketValuation && (
              <p className="mt-1 text-xs text-neutral-500">
                Valoración {formatEurEs(equity.latestMarketValuation)} −
                hipoteca {formatEurEs(equity.mortgageRemainingPrincipal)}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40">
        <h2 className="text-lg font-semibold">Liquidación gastos (Q-21)</h2>
        <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
          {data.expenseSettlement.interpretation}
        </p>
        <p className="mt-3 text-2xl font-semibold tabular-nums">
          {formatEurEs(data.expenseSettlement.netBeatrizOwesKevin)}
          <span className="ml-2 text-sm font-normal text-neutral-600">
            (positivo: Beatriz debe a Kevin)
          </span>
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
          <h2 className="text-lg font-semibold">Flujo mensual (cuenta conjunta)</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashflowChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => formatEurEs(String(v))} />
                <Tooltip
                  formatter={(v: number) => formatEurEs(String(v))}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="entradas"
                  stackId="1"
                  stroke="#15803d"
                  fill="#bbf7d0"
                />
                <Area
                  type="monotone"
                  dataKey="salidas"
                  stackId="2"
                  stroke="#b91c1c"
                  fill="#fecaca"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
          <h2 className="text-lg font-semibold">Hipoteca: proyección vs real</h2>
          <p className="text-xs text-neutral-500">
            Acumulado real — intereses{" "}
            {formatEurEs(data.mortgageProgress.cumulativeActual.interest)},
            capital{" "}
            {formatEurEs(data.mortgageProgress.cumulativeActual.principal)}
          </p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mortgageChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periodo" />
                <YAxis tickFormatter={(v) => formatEurEs(String(v))} />
                <Tooltip
                  formatter={(v: number) => formatEurEs(String(v))}
                />
                <Bar
                  dataKey="capitalProyeccion"
                  name="Capital (proyección muestra)"
                  fill="#404040"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="text-sm text-neutral-600 dark:text-neutral-400">
        <p>
          Trails disponibles — Kevin:{" "}
          {formatEurEs(cap.fundingTrails.kevin.openRemaining)}; Beatriz:{" "}
          {formatEurEs(cap.fundingTrails.beatriz.openRemaining)}
        </p>
      </section>
    </div>
  );
}