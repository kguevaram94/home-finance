import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/current-user";
import { AppNav } from "@/components/app-nav";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <AppNav />
      <h1 className="text-3xl font-semibold tracking-tight">Home Finance</h1>
      <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
        Gestión financiera del hogar para Kevin y Beatriz: importación bancaria,
        clasificación, hipoteca, informes y documentos (MVP).
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/login"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          Iniciar sesión
        </Link>
      </div>
    </main>
  );
}