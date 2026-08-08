"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import FiltrosLeads from "@/components/FiltrosLeads";
import { ETIQUETA_ESTADO_LEAD } from "@/lib/etiquetas";
import type { Etiqueta, LeadConEtiquetas } from "@/lib/datos";

type ListaLeadsProps = {
  leads: LeadConEtiquetas[];
  etiquetas: Etiqueta[];
};

export default function ListaLeads({ leads, etiquetas }: ListaLeadsProps) {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("");
  const [etiquetaId, setEtiquetaId] = useState("");

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return leads.filter((lead) => {
      const coincideTexto =
        !texto ||
        lead.nombre.toLowerCase().includes(texto) ||
        (lead.email ?? "").toLowerCase().includes(texto);
      const coincideEstado = !estado || lead.estado === estado;
      const coincideEtiqueta =
        !etiquetaId || lead.etiquetas.some((etiqueta) => etiqueta.id === etiquetaId);
      return coincideTexto && coincideEstado && coincideEtiqueta;
    });
  }, [leads, busqueda, estado, etiquetaId]);

  return (
    <div>
      <FiltrosLeads
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        estado={estado}
        onEstado={setEstado}
        etiquetaId={etiquetaId}
        onEtiqueta={setEtiquetaId}
        etiquetas={etiquetas}
      />

      <p className="mt-4 text-body-sm text-muted">
        {filtrados.length} de {leads.length} leads
      </p>

      {filtrados.length === 0 ? (
        <div className="mt-4 rounded-xl border border-hairline bg-surface-card p-10 text-center">
          <p className="text-title-sm text-ink">Sin resultados</p>
          <p className="mt-1 text-body-sm text-muted">
            Prueba con otra búsqueda o quita algún filtro.
          </p>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface-card">
          {filtrados.map((lead, indice) => (
            <Link
              key={lead.id}
              href={`/leads/${lead.id}`}
              style={{ animationDelay: `${Math.min(indice, 8) * 40}ms` }}
              className="animate-fade-in-up flex flex-col gap-3 p-4 transition-colors hover:bg-canvas-soft sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-title-sm text-ink">{lead.nombre}</p>
                <p className="text-body-sm text-muted">
                  {lead.email ?? "sin email"}
                  {lead.empresa ? ` · ${lead.empresa}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-pill bg-surface-strong px-2.5 py-1 text-caption-uppercase text-ink">
                  {ETIQUETA_ESTADO_LEAD[lead.estado]}
                </span>
                {lead.etiquetas.map((etiqueta) => (
                  <span
                    key={etiqueta.id}
                    className="rounded-pill px-2.5 py-1 text-caption-uppercase text-ink"
                    style={{ backgroundColor: etiqueta.color ?? undefined }}
                  >
                    {etiqueta.nombre}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
