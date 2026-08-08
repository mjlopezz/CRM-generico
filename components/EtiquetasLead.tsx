"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Etiqueta } from "@/lib/datos";

type EtiquetasLeadProps = {
  leadId: string;
  etiquetas: Etiqueta[];
  etiquetasDisponibles: Etiqueta[];
};

export default function EtiquetasLead({
  leadId,
  etiquetas,
  etiquetasDisponibles,
}: EtiquetasLeadProps) {
  const router = useRouter();
  const [enviando, setEnviando] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [seleccion, setSeleccion] = useState("");

  const porAsignar = etiquetasDisponibles.filter(
    (disponible) => !etiquetas.some((asignada) => asignada.id === disponible.id),
  );

  async function llamarApi(etiquetaId: string, metodo: "POST" | "DELETE") {
    setError(null);
    setEnviando(etiquetaId);
    try {
      const respuesta = await fetch(`/api/leads/${leadId}/etiquetas`, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ etiqueta_id: etiquetaId }),
      });
      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "No se ha podido actualizar la etiqueta.");
        return;
      }
      setSeleccion("");
      router.refresh();
    } catch {
      setError("No se ha podido conectar con el servidor.");
    } finally {
      setEnviando(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {etiquetas.length === 0 ? (
          <p className="text-body-sm text-muted">Este lead no tiene etiquetas todavía.</p>
        ) : (
          etiquetas.map((etiqueta) => (
            <span
              key={etiqueta.id}
              className="flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-caption-uppercase text-ink"
              style={{ backgroundColor: etiqueta.color ?? undefined }}
            >
              {etiqueta.nombre}
              <button
                type="button"
                onClick={() => llamarApi(etiqueta.id, "DELETE")}
                disabled={enviando === etiqueta.id}
                aria-label={`Quitar etiqueta ${etiqueta.nombre}`}
                className="text-ink/70 transition-colors hover:text-ink disabled:opacity-50"
              >
                ✕
              </button>
            </span>
          ))
        )}
      </div>

      {porAsignar.length > 0 && (
        <div className="mt-3 flex items-center gap-2">
          <select
            value={seleccion}
            onChange={(evento) => setSeleccion(evento.target.value)}
            className="h-9 rounded-md border border-hairline-strong bg-surface-card px-3 text-body-sm text-ink focus:border-2 focus:border-ink focus:outline-none"
          >
            <option value="">Añadir etiqueta…</option>
            {porAsignar.map((etiqueta) => (
              <option key={etiqueta.id} value={etiqueta.id}>
                {etiqueta.nombre}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!seleccion || enviando === seleccion}
            onClick={() => llamarApi(seleccion, "POST")}
            className="h-9 rounded-pill border border-hairline-strong px-4 text-button text-ink transition-colors hover:bg-surface-strong disabled:opacity-50"
          >
            Añadir
          </button>
        </div>
      )}

      {error && <p className="mt-2 text-body-sm text-error">{error}</p>}
    </div>
  );
}
