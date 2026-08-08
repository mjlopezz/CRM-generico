import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { esquemaCrearEtiqueta } from "@/lib/validacion";
import { errorApi, mensajeErrorValidacion, respuestaErrorSupabase } from "@/lib/api";

/** Lista el catálogo de etiquetas. */
export async function GET() {
  const { data, error } = await supabase
    .from("etiquetas")
    .select("*")
    .order("nombre", { ascending: true });

  if (error) return respuestaErrorSupabase(error, "leer las etiquetas");

  return NextResponse.json(data ?? []);
}

/** Crea una etiqueta nueva. */
export async function POST(request: NextRequest) {
  const cuerpo = await request.json().catch(() => null);
  if (!cuerpo) return errorApi("El cuerpo de la petición no es JSON válido.", 400);

  const resultado = esquemaCrearEtiqueta.safeParse(cuerpo);
  if (!resultado.success) {
    return errorApi(mensajeErrorValidacion(resultado.error), 400);
  }

  const { data, error } = await supabase
    .from("etiquetas")
    .insert({
      nombre: resultado.data.nombre,
      color: resultado.data.color || null,
    })
    .select()
    .single();

  if (error) return respuestaErrorSupabase(error, "crear la etiqueta");

  return NextResponse.json(data, { status: 201 });
}
