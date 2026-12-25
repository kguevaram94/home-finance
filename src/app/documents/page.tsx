import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AppNav } from "@/components/app-nav";
import { DocumentsClient } from "./documents-client";

export default async function DocumentsPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/documents");
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <AppNav current="/documents" />
      <h1 className="text-2xl font-semibold tracking-tight">Documentos</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Almacenamiento local con checksum SHA-256 y evidencia Q-02.
      </p>
      <div className="mt-8">
        <DocumentsClient />
      </div>
    </main>
  );
}