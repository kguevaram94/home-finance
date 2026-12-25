import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AppNav } from "@/components/app-nav";
import { DashboardClient } from "./dashboard-client";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/dashboard");
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <AppNav current="/dashboard" />
      <h1 className="text-2xl font-semibold tracking-tight">
        Panel de control
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Informes MVP (Q-19): capital e igualación, patrimonio contable vs
        mercado (Q-16), flujo mensual y hipoteca.
      </p>
      <div className="mt-8">
        <DashboardClient />
      </div>
    </main>
  );
}