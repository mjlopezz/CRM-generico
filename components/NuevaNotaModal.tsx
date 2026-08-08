"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioNota from "@/components/FormularioNota";

export default function NuevaNotaModal({ leadId }: { leadId: string }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="h-9 rounded-pill border border-hairline-strong px-4 text-button text-ink transition-colors hover:bg-surface-strong"
      >
        Añadir nota
      </button>
      <Modal open={abierto} onClose={() => setAbierto(false)} title="Nueva nota">
        <FormularioNota
          leadId={leadId}
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
        />
      </Modal>
    </>
  );
}
