"use client";

import { formatearEuros } from "@/lib/formato";
import type { OportunidadConLead } from "@/lib/datos";

type TarjetaOportunidadProps = {
  oportunidad: OportunidadConLead;
  arrastrando: boolean;
  onDragStart: (evento: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
};

export default function TarjetaOportunidad({
  oportunidad,
  arrastrando,
  onDragStart,
  onDragEnd,
}: TarjetaOportunidadProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`cursor-grab rounded-lg border border-hairline bg-surface-card p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-150 active:cursor-grabbing ${
        arrastrando ? "rotate-2 scale-95 opacity-50" : "hover:-translate-y-0.5"
      }`}
    >
      <p className="text-title-sm text-ink">{oportunidad.titulo}</p>
      <p className="mt-1 text-body-sm text-muted">{oportunidad.lead?.nombre ?? "Sin lead"}</p>
      <p className="mt-2 text-body-strong text-ink">
        {formatearEuros(Number(oportunidad.valor ?? 0))}
      </p>
    </div>
  );
}
