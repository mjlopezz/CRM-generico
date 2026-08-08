import Embudo from "@/components/Embudo";
import { obtenerMetricasDashboard } from "@/lib/datos";
import { formatearEuros } from "@/lib/formato";

export default async function Dashboard() {
  const metricas = await obtenerMetricasDashboard();

  const tarjetas = [
    { etiqueta: "Leads totales", valor: metricas.totalLeads.toString() },
    {
      etiqueta: "Oportunidades abiertas",
      valor: metricas.oportunidadesAbiertas.toString(),
    },
    { etiqueta: "Valor del pipeline", valor: formatearEuros(metricas.valorPipeline) },
  ];

  return (
    <main className="animate-fade-in-up mx-auto max-w-[1200px] px-4 py-section sm:px-6">
      <h1 className="font-display text-display-lg text-ink">Dashboard</h1>
      <p className="mt-2 text-body-md text-body">
        Los números clave del pipeline, de un vistazo.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {tarjetas.map((tarjeta) => (
          <div
            key={tarjeta.etiqueta}
            className="rounded-xl border border-hairline bg-surface-card p-6"
          >
            <p className="text-caption-uppercase text-muted">{tarjeta.etiqueta}</p>
            <p className="mt-2 font-display text-display-sm text-ink">
              {tarjeta.valor}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <Embudo
          pasosLeads={metricas.pasosLeads}
          pasosOportunidades={metricas.pasosOportunidades}
        />
      </div>
    </main>
  );
}
