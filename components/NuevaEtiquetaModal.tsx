"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioEtiqueta from "@/components/FormularioEtiqueta";

export default function NuevaEtiquetaModal() {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="h-10 rounded-pill bg-primary px-5 text-button text-on-primary transition-colors hover:bg-primary-active"
      >
        Nueva etiqueta
      </button>
      <Modal open={abierto} onClose={() => setAbierto(false)} title="Nueva etiqueta">
        <FormularioEtiqueta
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
          textoBoton="Guardar"
        />
      </Modal>
    </>
  );
}
