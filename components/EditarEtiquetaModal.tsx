"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import FormularioEtiqueta, { type ValoresEtiqueta } from "@/components/FormularioEtiqueta";

export default function EditarEtiquetaModal({
  etiquetaId,
  nombreEtiqueta,
  valoresIniciales,
}: {
  etiquetaId: string;
  nombreEtiqueta: string;
  valoresIniciales: ValoresEtiqueta;
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="rounded-pill px-2.5 py-1 text-caption-uppercase text-ink transition-transform hover:scale-105"
        style={{ backgroundColor: valoresIniciales.color ?? undefined }}
      >
        {nombreEtiqueta}
      </button>
      <Modal
        open={abierto}
        onClose={() => setAbierto(false)}
        title={`Editar ${nombreEtiqueta}`}
      >
        <FormularioEtiqueta
          onCancelar={() => setAbierto(false)}
          onGuardado={() => setAbierto(false)}
          etiquetaId={etiquetaId}
          valoresIniciales={valoresIniciales}
          textoBoton="Guardar cambios"
        />
      </Modal>
    </>
  );
}
