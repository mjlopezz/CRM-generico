import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaEditarLead } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Edita los datos y/o el estado de un lead. */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaEditarLead.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { email, telefono, empresa, origen, ...resto } = resultado.data;
  const cambios: Record<string, unknown> = { ...resto };
  if (email !== undefined) cambios.email = email || null;
  if (telefono !== undefined) cambios.telefono = telefono || null;
  if (empresa !== undefined) cambios.empresa = empresa || null;
  if (origen !== undefined) cambios.origen = origen || null;

  const { data, error } = await supabase
    .from("leads")
    .update(cambios)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) return respuestaErrorSupabase(error, "editar el lead");
  if (!data) return errorApi("No se ha encontrado el lead.", 404);

  return NextResponse.json(data);
}
