import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaCrearLead } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Crea un lead nuevo. */
export async function POST(request: NextRequest) {
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaCrearLead.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { email, telefono, empresa, origen, ...resto } = resultado.data;

  const { data, error } = await supabase
    .from("leads")
    .insert({
      ...resto,
      email: email || null,
      telefono: telefono || null,
      empresa: empresa || null,
      origen: origen || null,
    })
    .select()
    .single();

  if (error) return respuestaErrorSupabase(error, "crear el lead");

  return NextResponse.json(data, { status: 201 });
}
