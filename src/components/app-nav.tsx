import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Panel" },
  { href: "/capital", label: "Capital" },
  { href: "/banking", label: "Banca" },
  { href: "/mortgage", label: "Hipoteca" },
  { href: "/documents", label: "Documentos" },
] as const;

export function AppNav({ current }: { current?: string }) {
  return (
    <nav className="mb-8 flex flex-wrap gap-2 border-b border-neutral-200 pb-4 dark:border-neutral-700">
      {links.map((link) => {
        const active = current === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              active
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}