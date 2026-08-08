"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COLORES_ETIQUETA } from "@/lib/etiquetas";

const claseCampo =
  "mt-1 h-11 w-full rounded-md border border-hairline-strong bg-surface-card px-4 text-body-md text-ink transition-colors focus:border-2 focus:border-ink focus:outline-none";

export type ValoresEtiqueta = {
  nombre?: string;
  color?: string | null;
};

type FormularioEtiquetaProps = {
  onCancelar: () => void;
  onGuardado?: () => void;
  etiquetaId?: string;
  valoresIniciales?: ValoresEtiqueta;
  textoBoton?: string;
};

export default function FormularioEtiqueta({
  onCancelar,
  onGuardado,
  etiquetaId,
  valoresIniciales,
  textoBoton = "Guardar",
}: FormularioEtiquetaProps) {
  const router = useRouter();
  const [color, setColor] = useState(valoresIniciales?.color ?? COLORES_ETIQUETA[0]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const formulario = new FormData(evento.currentTarget);
    const cuerpo = {
      nombre: formulario.get("nombre"),
      color: formulario.get("color"),
    };

    try {
      const respuesta = await fetch(etiquetaId ? `/api/etiquetas/${etiquetaId}` : "/api/etiquetas", {
        method: etiquetaId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "No se ha podido guardar la etiqueta.");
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
        <label className="text-body-sm text-body" htmlFor="etiqueta-nombre">
          Nombre
        </label>
        <input
          id="etiqueta-nombre"
          name="nombre"
          required
          defaultValue={valoresIniciales?.nombre}
          placeholder="Cliente VIP, Frío, Evento verano…"
          className={claseCampo}
        />
      </div>

      <div>
        <p className="text-body-sm text-body">Color</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {COLORES_ETIQUETA.map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => setColor(opcion)}
              aria-label={`Color ${opcion}`}
              aria-pressed={color === opcion}
              className={`flex h-9 w-9 items-center justify-center rounded-full ring-offset-2 transition-shadow ${
                color === opcion ? "ring-2 ring-ink" : ""
              }`}
              style={{ backgroundColor: opcion }}
            >
              {color === opcion && <span className="text-on-primary">✓</span>}
            </button>
          ))}
        </div>
        <input type="hidden" name="color" value={color} />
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
          {enviando ? "Guardando…" : textoBoton}
        </button>
      </div>
    </form>
  );
}
