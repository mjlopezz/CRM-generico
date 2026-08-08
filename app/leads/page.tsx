import ListaLeads from "@/components/ListaLeads";
import NuevoLeadModal from "@/components/NuevoLeadModal";
import { obtenerEtiquetas, obtenerLeads } from "@/lib/datos";

export default async function LeadsPage() {
  const [leads, etiquetas] = await Promise.all([obtenerLeads(), obtenerEtiquetas()]);

  return (
    <main className="animate-fade-in-up mx-auto max-w-[1200px] px-4 py-section sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-display-lg text-ink">Leads</h1>
          <p className="mt-2 text-body-md text-body">
            Todos tus leads, con búsqueda y filtros por estado y etiqueta.
          </p>
        </div>
        <NuevoLeadModal />
      </div>

      <div className="mt-8">
        <ListaLeads leads={leads} etiquetas={etiquetas} />
      </div>
    </main>
  );
}
