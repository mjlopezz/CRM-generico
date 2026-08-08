"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FASES_OPORTUNIDAD, ETIQUETA_FASE_OPORTUNIDAD, type FaseOportunidad } from "@/lib/etiquetas";

const claseCampo =
  "mt-1 h-11 w-full rounded-md border border-hairline-strong bg-surface-card px-4 text-body-md text-ink transition-colors focus:border-2 focus:border-ink focus:outline-none";
const claseEtiqueta = "text-body-sm text-body";

type FormularioOportunidadProps = {
  onCancelar: () => void;
  onGuardado?: () => void;
  leads: { id: string; nombre: string }[];
  faseInicial?: FaseOportunidad;
};

export default function FormularioOportunidad({
  onCancelar,
  onGuardado,
  leads,
  faseInicial = "contactado",
}: FormularioOportunidadProps) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const formulario = new FormData(evento.currentTarget);
    const cuerpo = {
      titulo: formulario.get("titulo"),
      lead_id: formulario.get("lead_id"),
      valor: formulario.get("valor") || null,
      cierre_estimado: formulario.get("cierre_estimado"),
      fase: formulario.get("fase"),
    };

    try {
      const respuesta = await fetch("/api/oportunidades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "No se ha podido guardar la oportunidad.");
        return;
      }

      router.refresh();
      onGuardado?.();
    } catch {
      setError("No se ha podido conectar con el servidor.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={manejarEnvio} className="space-y-4">
      <div>
        <label className={claseEtiqueta} htmlFor="oportunidad-titulo">
          Título
        </label>
        <input id="oportunidad-titulo" name="titulo" required className={claseCampo} />
      </div>

      <div>
        <label className={claseEtiqueta} htmlFor="oportunidad-lead">
          Lead
        </label>
        <select id="oportunidad-lead" name="lead_id" required className={claseCampo}>
          <option value="">Selecciona un lead…</option>
          {leads.map((lead) => (
            <option key={lead.id} value={lead.id}>
              {lead.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={claseEtiqueta} htmlFor="oportunidad-valor">
            Valor (€)
          </label>
          <input
            id="oportunidad-valor"
            name="valor"
            type="number"
            min="0"
            step="100"
            className={claseCampo}
          />
        </div>
        <div>
          <label className={claseEtiqueta} htmlFor="oportunidad-cierre">
            Cierre estimado
          </label>
          <input id="oportunidad-cierre" name="cierre_estimado" type="date" className={claseCampo} />
        </div>
      </div>

      <div>
        <label className={claseEtiqueta} htmlFor="oportunidad-fase">
          Fase
        </label>
        <select
          id="oportunidad-fase"
          name="fase"
          defaultValue={faseInicial}
          className={claseCampo}
        >
          {FASES_OPORTUNIDAD.map((fase) => (
            <option key={fase} value={fase}>
              {ETIQUETA_FASE_OPORTUNIDAD[fase]}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="animate-fade-in-up rounded-md bg-surface-strong px-4 py-3 text-body-sm text-error">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancelar}
          className="h-10 rounded-pill border border-hairline-strong px-5 text-button text-ink transition-colors hover:bg-surface-strong"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={enviando}
          className="h-10 rounded-pill bg-primary px-5 text-button text-on-primary transition-colors hover:bg-primary-active disabled:opacity-60"
        >
          {enviando ? "Guardando…" : "Crear oportunidad"}
        </button>
      </div>
    </form>
  );
}
