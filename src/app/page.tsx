import Link from "next/link";
import { AppNav } from "@/components/app-nav";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <AppNav current="/" />
      <h1 className="text-3xl font-semibold tracking-tight">Home Finance</h1>
      <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
        Gestión financiera del hogar para Kevin y Beatriz: importación bancaria,
        clasificación, hipoteca y conceptos de capital (MVP).
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/login"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          Iniciar sesión
        </Link>
        <Link
          href="/banking"
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium dark:border-neutral-600"
        >
          Banca e importación CSV
        </Link>
        <Link
          href="/mortgage"
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium dark:border-neutral-600"
        >
          Hipoteca
        </Link>
        <Link
          href="/capital"
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium dark:border-neutral-600"
        >
          Conceptos de capital
        </Link>
      </div>
    </main>
  );
}