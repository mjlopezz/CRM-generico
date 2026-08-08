import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaCrearOportunidad } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Crea una oportunidad ligada a un lead. */
export async function POST(request: NextRequest) {
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaCrearOportunidad.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { cierre_estimado, ...resto } = resultado.data;

  const { data, error } = await supabase
    .from("oportunidades")
    .insert({
      ...resto,
      cierre_estimado: cierre_estimado || null,
    })
    .select()
    .single();

  if (error) return respuestaErrorSupabase(error, "crear la oportunidad");

  return NextResponse.json(data, { status: 201 });
}
