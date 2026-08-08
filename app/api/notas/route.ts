import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaCrearNota } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Añade una nota a un lead. */
export async function POST(request: NextRequest) {
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaCrearNota.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { data, error } = await supabase
    .from("notas")
    .insert(resultado.data)
    .select()
    .single();

  if (error) return respuestaErrorSupabase(error, "añadir la nota");

  return NextResponse.json(data, { status: 201 });
}
