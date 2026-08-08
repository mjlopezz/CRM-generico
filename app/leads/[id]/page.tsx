import { notFound } from "next/navigation";
import FichaLead from "@/components/FichaLead";
import { obtenerEtiquetas, obtenerLead } from "@/lib/datos";

export default async function FichaLeadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [lead, etiquetasDisponibles] = await Promise.all([
    obtenerLead(id),
    obtenerEtiquetas(),
  ]);

  if (!lead) notFound();

  return <FichaLead lead={lead} etiquetasDisponibles={etiquetasDisponibles} />;
}
