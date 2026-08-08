import NuevaOportunidadModal from "@/components/NuevaOportunidadModal";
import PipelineOportunidades from "@/components/PipelineOportunidades";
import { obtenerLeads, obtenerOportunidades } from "@/lib/datos";

export default async function OportunidadesPage() {
  const [oportunidades, leads] = await Promise.all([
    obtenerOportunidades(),
    obtenerLeads(),
  ]);

  const leadsParaFormulario = leads.map((lead) => ({ id: lead.id, nombre: lead.nombre }));

  return (
    <main className="animate-fade-in-up mx-auto max-w-[1200px] px-4 py-section sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-display-lg text-ink">Oportunidades</h1>
          <p className="mt-2 text-body-md text-body">
            El pipeline por fases. Arrastra una tarjeta para cambiarla de fase.
          </p>
        </div>
        <NuevaOportunidadModal leads={leadsParaFormulario} />
      </div>

      <div className="mt-8">
        <PipelineOportunidades
          oportunidadesIniciales={oportunidades}
          leads={leadsParaFormulario}
        />
      </div>
    </main>
  );
}
