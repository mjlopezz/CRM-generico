import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaEditarOportunidad } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Edita el título, valor, fase y/o cierre estimado de una oportunidad. */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaEditarOportunidad.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { cierre_estimado, ...resto } = resultado.data;
  const cambios: Record<string, unknown> = { ...resto };
  if (cierre_estimado !== undefined) cambios.cierre_estimado = cierre_estimado || null;

  const { data, error } = await supabase
    .from("oportunidades")
    .update(cambios)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) return respuestaErrorSupabase(error, "editar la oportunidad");
  if (!data) return errorApi("No se ha encontrado la oportunidad.", 404);

  return NextResponse.json(data);
}
