export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Home Finance</h1>
      <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
        Gestión financiera del hogar para dos copropietarios. Inicia sesión
        para gestionar conceptos de capital y funding trails (PR-T3).
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="/login"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          Iniciar sesión
        </a>
        <a
          href="/capital"
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium dark:border-neutral-600"
        >
          Conceptos de capital
        </a>
      </div>
    </main>
  );
}