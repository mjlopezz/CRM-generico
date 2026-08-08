"use client";

import type { Etiqueta } from "@/lib/datos";

const ESTADOS = [
  { value: "", label: "Todos los estados" },
  { value: "nuevo", label: "Nuevo" },
  { value: "cualificado", label: "Cualificado" },
  { value: "descartado", label: "Descartado" },
];

const claseCampo =
  "h-11 rounded-md border border-hairline-strong bg-surface-card px-4 text-body-md text-ink transition-colors focus:border-2 focus:border-ink focus:outline-none";

type FiltrosLeadsProps = {
  busqueda: string;
  onBusqueda: (valor: string) => void;
  estado: string;
  onEstado: (valor: string) => void;
  etiquetaId: string;
  onEtiqueta: (valor: string) => void;
  etiquetas: Etiqueta[];
};

export default function FiltrosLeads({
  busqueda,
  onBusqueda,
  estado,
  onEstado,
  etiquetaId,
  onEtiqueta,
  etiquetas,
}: FiltrosLeadsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="search"
        value={busqueda}
        onChange={(evento) => onBusqueda(evento.target.value)}
        placeholder="Buscar por nombre o email…"
        className={`${claseCampo} w-full sm:max-w-xs`}
      />
      <select
        value={estado}
        onChange={(evento) => onEstado(evento.target.value)}
        className={claseCampo}
      >
        {ESTADOS.map((opcion) => (
          <option key={opcion.value} value={opcion.value}>
            {opcion.label}
          </option>
        ))}
      </select>
      <select
        value={etiquetaId}
        onChange={(evento) => onEtiqueta(evento.target.value)}
        className={claseCampo}
      >
        <option value="">Todas las etiquetas</option>
        {etiquetas.map((etiqueta) => (
          <option key={etiqueta.id} value={etiqueta.id}>
            {etiqueta.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}
