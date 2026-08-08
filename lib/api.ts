import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

/** Respuesta de error uniforme para las rutas de app/api/. */
export function errorApi(mensaje: string, status: number) {
  return NextResponse.json({ error: mensaje }, { status });
}

/** Convierte un error de validación de zod en un mensaje legible en español. */
export function mensajeErrorValidacion(error: ZodError): string {
  const primero = error.issues[0];
  if (!primero) return "Los datos enviados no son válidos.";
  const campo = primero.path.join(".");
  return campo ? `${campo}: ${primero.message}` : primero.message;
}

type CodigoPostgres = { code?: string; message?: string };

/** Traduce errores comunes de Postgres/Supabase a un mensaje y código HTTP en español. */
export function respuestaErrorSupabase(error: CodigoPostgres, contexto: string) {
  if (error.code === "23505") {
    return errorApi("Ya existe un registro con ese valor único.", 409);
  }
  if (error.code === "23503") {
    return errorApi("El registro relacionado no existe.", 404);
  }
  return errorApi(`No se ha podido ${contexto}: ${error.message ?? "error desconocido"}`, 500);
}
