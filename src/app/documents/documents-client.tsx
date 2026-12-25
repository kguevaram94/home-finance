"use client";

import { FormEvent, useEffect, useState } from "react";

type DocumentRow = {
  id: string;
  originalFilename: string;
  mimeType: string;
  byteSize: string;
  checksumSha256: string;
  uploadedAt: string;
  links: { entityType: string; entityId: string }[];
};

export function DocumentsClient() {
  const [docs, setDocs] = useState<DocumentRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = () => {
    void fetch("/api/documents")
      .then(async (r) => {
        if (!r.ok) throw new Error("No se pudieron listar documentos");
        return r.json() as Promise<{ data: DocumentRow[] }>;
      })
      .then((j) => setDocs(j.data))
      .catch(() => setError("Error al cargar documentos"));
  };

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUploading(true);
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const r = await fetch("/api/documents", { method: "POST", body: data });
      if (!r.ok) {
        const body = (await r.json()) as { error?: { message?: string } };
        throw new Error(body.error?.message ?? "Error al subir");
      }
      form.reset();
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-700"
      >
        <h2 className="text-lg font-semibold">Subir documento (Q-17)</h2>
        <div>
          <label className="block text-sm font-medium" htmlFor="file">
            Archivo (PDF, imágenes, CSV; máx. 25 MB)
          </label>
          <input
            id="file"
            name="file"
            type="file"
            required
            accept=".pdf,.jpg,.jpeg,.png,.webp,.csv,application/pdf,image/jpeg,image/png,image/webp,text/csv"
            className="mt-1 block w-full text-sm"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium" htmlFor="entityType">
              Vincular a (opcional)
            </label>
            <select
              id="entityType"
              name="entityType"
              className="mt-1 w-full rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-600"
            >
              <option value="">— Ninguno —</option>
              <option value="CapitalConcept">Concepto de capital</option>
              <option value="BankTransaction">Movimiento bancario</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium" htmlFor="entityId">
              ID de entidad (UUID)
            </label>
            <input
              id="entityId"
              name="entityId"
              type="text"
              placeholder="uuid…"
              className="mt-1 w-full rounded border border-neutral-300 px-2 py-1 text-sm dark:border-neutral-600"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900"
        >
          {uploading ? "Subiendo…" : "Subir"}
        </button>
        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </form>

      <section>
        <h2 className="text-lg font-semibold">Documentos almacenados</h2>
        <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-700">
          {docs.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
              <span className="font-medium">{d.originalFilename}</span>
              <span className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs dark:bg-neutral-800">
                SHA-256: {d.checksumSha256.slice(0, 12)}…
              </span>
              <span className="text-neutral-500">{d.mimeType}</span>
              <span className="text-neutral-500">
                {(Number(d.byteSize) / 1024).toFixed(1)} KiB
              </span>
              <a
                className="text-neutral-900 underline dark:text-neutral-100"
                href={`/api/documents/${d.id}/download`}
              >
                Descargar
              </a>
            </li>
          ))}
          {docs.length === 0 && (
            <li className="py-4 text-neutral-500">No hay documentos aún.</li>
          )}
        </ul>
      </section>
    </div>
  );
}