"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioLead, { type ValoresLead } from "@/components/FormularioLead";

export default function EditarLeadModal({
  leadId,
  nombreLead,
  valoresIniciales,
}: {
  leadId: string;
  nombreLead: string;
  valoresIniciales: ValoresLead;
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="h-10 rounded-pill border border-hairline-strong px-5 text-button text-ink transition-colors hover:bg-surface-strong"
      >
        Editar
      </button>
      <Modal open={abierto} onClose={() => setAbierto(false)} title={`Editar ${nombreLead}`}>
        <FormularioLead
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
          leadId={leadId}
          valoresIniciales={valoresIniciales}
          textoBoton="Guardar cambios"
        />
      </Modal>
    </>
  );
}
