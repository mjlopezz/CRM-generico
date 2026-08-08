import Link from "next/link";
import EditarLeadModal from "@/components/EditarLeadModal";
import EtiquetasLead from "@/components/EtiquetasLead";
import NuevaNotaModal from "@/components/NuevaNotaModal";
import type { Etiqueta, LeadDetalle } from "@/lib/datos";
import { ETIQUETA_ESTADO_LEAD, ETIQUETA_FASE_OPORTUNIDAD } from "@/lib/etiquetas";
import { formatearEuros, formatearFecha } from "@/lib/formato";

export default function FichaLead({
  lead,
  etiquetasDisponibles,
}: {
  lead: LeadDetalle;
  etiquetasDisponibles: Etiqueta[];
}) {
  return (
    <main className="animate-fade-in-up mx-auto max-w-[900px] px-4 py-section sm:px-6">
      <Link
        href="/leads"
        className="text-body-sm text-muted transition-colors hover:text-ink"
      >
        ← Volver a leads
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-display-lg text-ink">{lead.nombre}</h1>
          <p className="mt-2 text-body-md text-body">
            {lead.empresa ?? "Sin empresa"}
            {lead.origen ? ` · ${lead.origen}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-pill bg-surface-strong px-2.5 py-1 text-caption-uppercase text-ink">
            {ETIQUETA_ESTADO_LEAD[lead.estado]}
          </span>
          <EditarLeadModal
            leadId={lead.id}
            nombreLead={lead.nombre}
            valoresIniciales={{
              nombre: lead.nombre,
              email: lead.email,
              telefono: lead.telefono,
              empresa: lead.empresa,
              origen: lead.origen,
              estado: lead.estado,
            }}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-hairline bg-surface-card p-6">
          <p className="text-caption-uppercase text-muted">Email</p>
          <p className="mt-1 text-body-md text-ink">{lead.email ?? "—"}</p>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-card p-6">
          <p className="text-caption-uppercase text-muted">Teléfono</p>
          <p className="mt-1 text-body-md text-ink">{lead.telefono ?? "—"}</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-title-sm text-ink">Etiquetas</h2>
        <div className="mt-3">
          <EtiquetasLead
            leadId={lead.id}
            etiquetas={lead.etiquetas}
            etiquetasDisponibles={etiquetasDisponibles}
          />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-title-sm text-ink">Oportunidades</h2>
        {lead.oportunidades.length === 0 ? (
          <p className="mt-3 text-body-sm text-muted">
            Este lead no tiene oportunidades todavía.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-hairline rounded-xl border border-hairline bg-surface-card">
            {lead.oportunidades.map((oportunidad) => (
              <div
                key={oportunidad.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="text-title-sm text-ink">{oportunidad.titulo}</p>
                  <p className="text-body-sm text-muted">
                    {oportunidad.cierre_estimado
                      ? `Cierre estimado: ${formatearFecha(oportunidad.cierre_estimado)}`
                      : "Sin fecha de cierre estimada"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-pill bg-surface-strong px-2.5 py-1 text-caption-uppercase text-ink">
                    {ETIQUETA_FASE_OPORTUNIDAD[oportunidad.fase]}
                  </span>
                  <span className="text-body-strong text-ink">
                    {formatearEuros(Number(oportunidad.valor ?? 0))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-title-sm text-ink">Notas</h2>
          <NuevaNotaModal leadId={lead.id} />
        </div>
        {lead.notas.length === 0 ? (
          <p className="mt-3 text-body-sm text-muted">Este lead no tiene notas todavía.</p>
        ) : (
          <div className="mt-3 space-y-3">
            {lead.notas.map((nota) => (
              <div
                key={nota.id}
                className="rounded-xl border border-hairline bg-surface-card p-4"
              >
                <p className="text-body-md text-ink">{nota.texto}</p>
                <p className="mt-2 text-caption text-muted">
                  {formatearFecha(nota.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
