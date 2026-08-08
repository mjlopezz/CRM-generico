"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type FormularioNotaProps = {
  leadId: string;
  onCancelar: () => void;
  onGuardado?: () => void;
};

export default function FormularioNota({ leadId, onCancelar, onGuardado }: FormularioNotaProps) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const formulario = new FormData(evento.currentTarget);
    const cuerpo = {
      lead_id: leadId,
      texto: formulario.get("texto"),
    };

    try {
      const respuesta = await fetch("/api/notas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "No se ha podido guardar la nota.");
        return;
      }

      router.refresh();
      onGuardado?.();
    } catch {
      setError("No se ha podido conectar con el servidor.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={manejarEnvio} className="space-y-4">
      <div>
        <label className="text-body-sm text-body" htmlFor="nota-texto">
          Nota
        </label>
        <textarea
          id="nota-texto"
          name="texto"
          required
          rows={4}
          placeholder="Escribe el seguimiento de este lead…"
          className="mt-1 w-full resize-none rounded-md border border-hairline-strong bg-surface-card px-4 py-3 text-body-md text-ink transition-colors focus:border-2 focus:border-ink focus:outline-none"
        />
      </div>

      {error && (
        <p className="animate-fade-in-up rounded-md bg-surface-strong px-4 py-3 text-body-sm text-error">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancelar}
          className="h-10 rounded-pill border border-hairline-strong px-5 text-button text-ink transition-colors hover:bg-surface-strong"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={enviando}
          className="h-10 rounded-pill bg-primary px-5 text-button text-on-primary transition-colors hover:bg-primary-active disabled:opacity-60"
        >
          {enviando ? "Guardando…" : "Añadir nota"}
        </button>
      </div>
    </form>
  );
}
