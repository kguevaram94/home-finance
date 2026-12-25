import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AppNav } from "@/components/app-nav";
import { CapitalClient } from "./capital-client";

export default async function CapitalPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/capital");
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <AppNav current="/capital" />
      <h1 className="text-2xl font-semibold tracking-tight">
        Conceptos de capital
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Ciclo de vida Q-02: evidencia, doble aprobación (Kevin y Beatriz) y
        contabilización explícita.
      </p>
      <div className="mt-8">
        <CapitalClient currentUserCode={user.code} />
      </div>
    </main>
  );
}