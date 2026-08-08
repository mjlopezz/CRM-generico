"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EstadoLead } from "@/lib/datos";

const ESTADOS = [
  { value: "nuevo", label: "Nuevo" },
  { value: "cualificado", label: "Cualificado" },
  { value: "descartado", label: "Descartado" },
];

const claseCampo =
  "mt-1 h-11 w-full rounded-md border border-hairline-strong bg-surface-card px-4 text-body-md text-ink transition-colors focus:border-2 focus:border-ink focus:outline-none";
const claseEtiqueta = "text-body-sm text-body";

export type ValoresLead = {
  nombre?: string;
  email?: string | null;
  telefono?: string | null;
  empresa?: string | null;
  origen?: string | null;
  estado?: EstadoLead;
};

type FormularioLeadProps = {
  onCancelar: () => void;
  onGuardado?: () => void;
  leadId?: string;
  valoresIniciales?: ValoresLead;
  textoBoton?: string;
};

export default function FormularioLead({
  onCancelar,
  onGuardado,
  leadId,
  valoresIniciales,
  textoBoton = "Crear lead",
}: FormularioLeadProps) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError(null);
    setEnviando(true);

    const formulario = new FormData(evento.currentTarget);
    const cuerpo = {
      nombre: formulario.get("nombre"),
      email: formulario.get("email"),
      telefono: formulario.get("telefono"),
      empresa: formulario.get("empresa"),
      origen: formulario.get("origen"),
      estado: formulario.get("estado"),
    };

    try {
      const respuesta = await fetch(leadId ? `/api/leads/${leadId}` : "/api/leads", {
        method: leadId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "No se ha podido guardar el lead.");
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
        <label className={claseEtiqueta} htmlFor="lead-nombre">
          Nombre
        </label>
        <input
          id="lead-nombre"
          name="nombre"
          required
          defaultValue={valoresIniciales?.nombre}
          className={claseCampo}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={claseEtiqueta} htmlFor="lead-email">
            Email
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            defaultValue={valoresIniciales?.email ?? ""}
            className={claseCampo}
          />
        </div>
        <div>
          <label className={claseEtiqueta} htmlFor="lead-telefono">
            Teléfono
          </label>
          <input
            id="lead-telefono"
            name="telefono"
            defaultValue={valoresIniciales?.telefono ?? ""}
            className={claseCampo}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={claseEtiqueta} htmlFor="lead-empresa">
            Empresa
          </label>
          <input
            id="lead-empresa"
            name="empresa"
            defaultValue={valoresIniciales?.empresa ?? ""}
            className={claseCampo}
          />
        </div>
        <div>
          <label className={claseEtiqueta} htmlFor="lead-origen">
            Origen
          </label>
          <input
            id="lead-origen"
            name="origen"
            placeholder="Web, referido…"
            defaultValue={valoresIniciales?.origen ?? ""}
            className={claseCampo}
          />
        </div>
      </div>

      <div>
        <label className={claseEtiqueta} htmlFor="lead-estado">
          Estado
        </label>
        <select
          id="lead-estado"
          name="estado"
          defaultValue={valoresIniciales?.estado ?? "nuevo"}
          className={claseCampo}
        >
          {ESTADOS.map((estado) => (
            <option key={estado.value} value={estado.value}>
              {estado.label}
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
          {enviando ? "Guardando…" : textoBoton}
        </button>
      </div>
    </form>
  );
}
