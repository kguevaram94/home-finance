import { redirect } from "next/navigation";
import { AppNav } from "@/components/app-nav";
import { getCurrentUser } from "@/lib/auth/current-user";
import { MortgageClient } from "./mortgage-client";

export default async function MortgagePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/mortgage");
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10" lang="es-ES">
      <AppNav current="/mortgage" />
      <h1 className="text-2xl font-semibold tracking-tight">Hipoteca</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Proyección francesa (Q-09), cuotas reales del banco (Q-28), reparto de
        intereses 50/50 y capital EQ-8 con funding trail.
      </p>
      <div className="mt-8">
        <MortgageClient />
      </div>
    </main>
  );
}