"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioOportunidad from "@/components/FormularioOportunidad";
import type { FaseOportunidad } from "@/lib/etiquetas";

type NuevaOportunidadModalProps = {
  leads: { id: string; nombre: string }[];
  faseInicial?: FaseOportunidad;
  variante?: "primaria" | "columna";
};

export default function NuevaOportunidadModal({
  leads,
  faseInicial,
  variante = "primaria",
}: NuevaOportunidadModalProps) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      {variante === "primaria" ? (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="h-10 rounded-pill bg-primary px-5 text-button text-on-primary transition-colors hover:bg-primary-active"
        >
          Nueva oportunidad
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="w-full rounded-md border border-dashed border-hairline-strong px-3 py-2 text-body-sm text-muted transition-colors hover:border-ink hover:text-ink"
        >
          + Añadir
        </button>
      )}
      <Modal open={abierto} onClose={() => setAbierto(false)} title="Nueva oportunidad">
        <FormularioOportunidad
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
          leads={leads}
          faseInicial={faseInicial}
        />
      </Modal>
    </>
  );
}
