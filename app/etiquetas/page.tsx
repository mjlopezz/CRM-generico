import GestionEtiquetas from "@/components/GestionEtiquetas";
import NuevaEtiquetaModal from "@/components/NuevaEtiquetaModal";
import { obtenerEtiquetas } from "@/lib/datos";

export default async function EtiquetasPage() {
  const etiquetas = await obtenerEtiquetas();

  return (
    <main className="animate-fade-in-up mx-auto max-w-[1200px] px-4 py-section sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-display-lg text-ink">Etiquetas</h1>
          <p className="mt-2 text-body-md text-body">
            El catálogo de etiquetas para clasificar tus leads.
          </p>
        </div>
        <NuevaEtiquetaModal />
      </div>

      <p className="mt-6 text-body-sm text-muted">
        {etiquetas.length} etiqueta{etiquetas.length === 1 ? "" : "s"} en el catálogo.
      </p>

      <div className="mt-4">
        <GestionEtiquetas etiquetas={etiquetas} />
      </div>
    </main>
  );
}
