import { NextResponse } from "next/server";
import { obtenerMetricasDashboard } from "@/lib/datos";

/** Métricas agregadas para el Dashboard: tarjetas + pasos de los dos embudos. */
export async function GET() {
  const metricas = await obtenerMetricasDashboard();
  return NextResponse.json(metricas);
}
