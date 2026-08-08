"use client";

import { useState } from "react";
import TarjetaOportunidad from "@/components/TarjetaOportunidad";
import NuevaOportunidadModal from "@/components/NuevaOportunidadModal";
import { FASES_OPORTUNIDAD, ETIQUETA_FASE_OPORTUNIDAD, type FaseOportunidad } from "@/lib/etiquetas";
import { formatearEuros } from "@/lib/formato";
import type { OportunidadConLead } from "@/lib/datos";

type PipelineOportunidadesProps = {
  oportunidadesIniciales: OportunidadConLead[];
  leads: { id: string; nombre: string }[];
};

export default function PipelineOportunidades({
  oportunidadesIniciales,
  leads,
}: PipelineOportunidadesProps) {
  const [oportunidades, setOportunidades] = useState(oportunidadesIniciales);
  const [arrastrandoId, setArrastrandoId] = useState<string | null>(null);
  const [columnaActiva, setColumnaActiva] = useState<FaseOportunidad | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function alSoltar(evento: React.DragEvent<HTMLDivElement>, fase: FaseOportunidad) {
    evento.preventDefault();
    const id = evento.dataTransfer.getData("text/plain");
    setColumnaActiva(null);
    setArrastrandoId(null);

    const oportunidad = oportunidades.find((o) => o.id === id);
    if (!oportunidad || oportunidad.fase === fase) return;
    const faseAnterior = oportunidad.fase;

    setError(null);
    setOportunidades((previas) =>
      previas.map((o) => (o.id === id ? { ...o, fase } : o)),
    );

    try {
      const respuesta = await fetch(`/api/oportunidades/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fase }),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setOportunidades((previas) =>
          previas.map((o) => (o.id === id ? { ...o, fase: faseAnterior } : o)),
        );
        setError(datos?.error ?? "No se ha podido mover la oportunidad de fase.");
      }
    } catch {
      setOportunidades((previas) =>
        previas.map((o) => (o.id === id ? { ...o, fase: faseAnterior } : o)),
      );
      setError("No se ha podido conectar con el servidor.");
    }
  }

  return (
    <div>
      {error && (
        <p className="animate-fade-in-up mb-3 rounded-md bg-surface-strong px-4 py-3 text-body-sm text-error">
          {error}
        </p>
      )}
      <div className="flex gap-4 overflow-x-auto pb-2">
      {FASES_OPORTUNIDAD.map((fase) => {
        const deEstaFase = oportunidades.filter((o) => o.fase === fase);
        const valorTotal = deEstaFase.reduce((suma, o) => suma + Number(o.valor ?? 0), 0);

        return (
          <div
            key={fase}
            onDragOver={(evento) => {
              evento.preventDefault();
              setColumnaActiva(fase);
            }}
            onDragLeave={() => setColumnaActiva((actual) => (actual === fase ? null : actual))}
            onDrop={(evento) => alSoltar(evento, fase)}
            className={`w-[260px] shrink-0 rounded-xl border p-3 transition-colors ${
              columnaActiva === fase
                ? "border-ink bg-canvas-soft"
                : "border-hairline bg-canvas-soft"
            }`}
          >
            <div className="flex items-baseline justify-between px-1">
              <p className="text-title-sm text-ink">{ETIQUETA_FASE_OPORTUNIDAD[fase]}</p>
              <span className="text-caption text-muted">{deEstaFase.length}</span>
            </div>
            <p className="px-1 text-body-sm text-muted">{formatearEuros(valorTotal)}</p>

            <div className="mt-3 space-y-2">
              {deEstaFase.map((oportunidad) => (
                <TarjetaOportunidad
                  key={oportunidad.id}
                  oportunidad={oportunidad}
                  arrastrando={arrastrandoId === oportunidad.id}
                  onDragStart={(evento) => {
                    evento.dataTransfer.effectAllowed = "move";
                    evento.dataTransfer.setData("text/plain", oportunidad.id);
                    setArrastrandoId(oportunidad.id);
                  }}
                  onDragEnd={() => {
                    setArrastrandoId(null);
                    setColumnaActiva(null);
                  }}
                />
              ))}
            </div>

            <div className="mt-2">
              <NuevaOportunidadModal leads={leads} faseInicial={fase} variante="columna" />
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}
