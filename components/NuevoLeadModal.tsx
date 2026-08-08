"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioLead from "@/components/FormularioLead";

export default function NuevoLeadModal() {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="h-10 rounded-pill bg-primary px-5 text-button text-on-primary transition-colors hover:bg-primary-active"
      >
        Nuevo lead
      </button>
      <Modal open={abierto} onClose={() => setAbierto(false)} title="Nuevo lead">
        <FormularioLead
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
        />
      </Modal>
    </>
  );
}
