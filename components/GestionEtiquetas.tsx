import EditarEtiquetaModal from "@/components/EditarEtiquetaModal";
import type { Etiqueta } from "@/lib/datos";

export default function GestionEtiquetas({ etiquetas }: { etiquetas: Etiqueta[] }) {
  if (etiquetas.length === 0) {
    return (
      <div className="rounded-xl border border-hairline bg-surface-card p-10 text-center">
        <p className="text-title-sm text-ink">Sin etiquetas todavía</p>
        <p className="mt-1 text-body-sm text-muted">
          Crea la primera con el botón &ldquo;Nueva etiqueta&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-hairline bg-surface-card p-6">
      <div className="flex flex-wrap gap-3">
        {etiquetas.map((etiqueta, indice) => (
          <div
            key={etiqueta.id}
            style={{ animationDelay: `${Math.min(indice, 8) * 40}ms` }}
            className="animate-fade-in-up"
          >
            <EditarEtiquetaModal
              etiquetaId={etiqueta.id}
              nombreEtiqueta={etiqueta.nombre}
              valoresIniciales={{ nombre: etiqueta.nombre, color: etiqueta.color }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
