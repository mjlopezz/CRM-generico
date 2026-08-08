import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaEtiquetaDeLead } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Asigna una etiqueta a un lead. */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaEtiquetaDeLead.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { error } = await supabase
    .from("lead_etiquetas")
    .insert({ lead_id: id, etiqueta_id: resultado.data.etiqueta_id });

  if (error) return respuestaErrorSupabase(error, "asignar la etiqueta");

  return NextResponse.json({ ok: true }, { status: 201 });
}

/** Quita una etiqueta de un lead. */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaEtiquetaDeLead.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { error } = await supabase
    .from("lead_etiquetas")
    .delete()
    .eq("lead_id", id)
    .eq("etiqueta_id", resultado.data.etiqueta_id);

  if (error) return respuestaErrorSupabase(error, "quitar la etiqueta");

  return NextResponse.json({ ok: true });
}
