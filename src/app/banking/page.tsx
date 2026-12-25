import { redirect } from "next/navigation";
import { AppNav } from "@/components/app-nav";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getDefaultPropertyId } from "@/lib/api/property";
import { prisma } from "@/lib/db";
import { BankingClient } from "./banking-client";

export default async function BankingPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/banking");
  }

  const propertyId = await getDefaultPropertyId();
  const jointAccount = await prisma.account.findFirst({
    where: { propertyId, code: "BANK.JOINT" },
    select: { id: true },
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-10" lang="es-ES">
      <AppNav current="/banking" />
      <h1 className="text-2xl font-semibold tracking-tight">
        Banca e importación CSV
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Importación con perfiles configurables, detección de duplicados (Q-08) y
        clasificación de movimientos (CA-1, Q-25, Q-27).
      </p>
      <div className="mt-8">
        <BankingClient jointBankAccountId={jointAccount?.id ?? ""} />
      </div>
    </main>
  );
}