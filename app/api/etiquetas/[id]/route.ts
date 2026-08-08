import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaEditarEtiqueta } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Edita el nombre y/o el color de una etiqueta. */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaEditarEtiqueta.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const cambios: Record<string, unknown> = {};
  if (resultado.data.nombre !== undefined) cambios.nombre = resultado.data.nombre;
  if (resultado.data.color !== undefined) cambios.color = resultado.data.color || null;

  const { data, error } = await supabase
    .from("etiquetas")
    .update(cambios)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) return respuestaErrorSupabase(error, "editar la etiqueta");
  if (!data) return errorApi("No se ha encontrado la etiqueta.", 404);

  return NextResponse.json(data);
}
