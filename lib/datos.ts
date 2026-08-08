import "server-only";
import { supabase } from "@/lib/supabase";
import {
  ESTADOS_LEAD,
  ETIQUETA_ESTADO_LEAD,
  ETIQUETA_FASE_OPORTUNIDAD,
  FASES_OPORTUNIDAD,
  type EstadoLead,
  type FaseOportunidad,
} from "@/lib/etiquetas";

export type { EstadoLead, FaseOportunidad };
export { ESTADOS_LEAD, FASES_OPORTUNIDAD };

export type Etiqueta = {
  id: string;
  nombre: string;
  color: string | null;
};

export type Nota = {
  id: string;
  lead_id: string;
  texto: string;
  created_at: string;
};

export type Oportunidad = {
  id: string;
  lead_id: string;
  titulo: string;
  valor: number | null;
  fase: FaseOportunidad;
  cierre_estimado: string | null;
  created_at: string;
};

export type Lead = {
  id: string;
  nombre: string;
  email: string | null;
  telefono: string | null;
  empresa: string | null;
  estado: EstadoLead;
  origen: string | null;
  created_at: string;
};

export type LeadConEtiquetas = Lead & { etiquetas: Etiqueta[] };

export type LeadDetalle = LeadConEtiquetas & {
  notas: Nota[];
  oportunidades: Oportunidad[];
};

export type OportunidadConLead = Oportunidad & {
  lead: { id: string; nombre: string } | null;
};

/** Todos los leads, con sus etiquetas, ordenados por fecha de creación descendente. */
export async function obtenerLeads(): Promise<LeadConEtiquetas[]> {
  const { data, error } = await supabase
    .from("leads")
    .select("*, lead_etiquetas(etiquetas(*))")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`No se han podido leer los leads: ${error.message}`);

  return (data ?? []).map((lead) => ({
    ...lead,
    etiquetas: (lead.lead_etiquetas ?? []).map(
      (rel: { etiquetas: Etiqueta }) => rel.etiquetas,
    ),
  }));
}

/** Un lead con etiquetas, notas y oportunidades. Null si no existe. */
export async function obtenerLead(id: string): Promise<LeadDetalle | null> {
  const { data, error } = await supabase
    .from("leads")
    .select(
      "*, lead_etiquetas(etiquetas(*)), notas(*), oportunidades(*)",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`No se ha podido leer el lead: ${error.message}`);
  if (!data) return null;

  return {
    ...data,
    etiquetas: (data.lead_etiquetas ?? []).map(
      (rel: { etiquetas: Etiqueta }) => rel.etiquetas,
    ),
    notas: (data.notas ?? []).sort(
      (a: Nota, b: Nota) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    ),
    oportunidades: data.oportunidades ?? [],
  };
}

/** Todas las oportunidades, con el nombre de su lead, ordenadas por fase. */
export async function obtenerOportunidades(): Promise<OportunidadConLead[]> {
  const { data, error } = await supabase
    .from("oportunidades")
    .select("*, lead:leads(id, nombre)")
    .order("created_at", { ascending: false });

  if (error)
    throw new Error(`No se han podido leer las oportunidades: ${error.message}`);

  return data ?? [];
}

/** El catálogo completo de etiquetas. */
export async function obtenerEtiquetas(): Promise<Etiqueta[]> {
  const { data, error } = await supabase
    .from("etiquetas")
    .select("*")
    .order("nombre", { ascending: true });

  if (error)
    throw new Error(`No se han podido leer las etiquetas: ${error.message}`);

  return data ?? [];
}

export type MetricasDashboard = {
  totalLeads: number;
  oportunidadesAbiertas: number;
  valorPipeline: number;
  pasosLeads: { etiqueta: string; valor: number }[];
  pasosOportunidades: { etiqueta: string; valor: number }[];
};

/** Métricas agregadas para el Dashboard: tarjetas + pasos de los dos embudos. */
export async function obtenerMetricasDashboard(): Promise<MetricasDashboard> {
  const [{ data: leads, error: errorLeads }, { data: oportunidades, error: errorOportunidades }] =
    await Promise.all([
      supabase.from("leads").select("estado"),
      supabase.from("oportunidades").select("fase, valor"),
    ]);

  if (errorLeads)
    throw new Error(`No se han podido leer los leads: ${errorLeads.message}`);
  if (errorOportunidades)
    throw new Error(
      `No se han podido leer las oportunidades: ${errorOportunidades.message}`,
    );

  const leadsPorEstado = new Map<EstadoLead, number>();
  for (const lead of leads ?? []) {
    leadsPorEstado.set(lead.estado, (leadsPorEstado.get(lead.estado) ?? 0) + 1);
  }

  const oportunidadesPorFase = new Map<FaseOportunidad, number>();
  let valorPipeline = 0;
  let oportunidadesAbiertas = 0;
  for (const oportunidad of oportunidades ?? []) {
    oportunidadesPorFase.set(
      oportunidad.fase,
      (oportunidadesPorFase.get(oportunidad.fase) ?? 0) + 1,
    );
    if (oportunidad.fase !== "ganada" && oportunidad.fase !== "perdida") {
      oportunidadesAbiertas += 1;
      valorPipeline += Number(oportunidad.valor ?? 0);
    }
  }

  return {
    totalLeads: leads?.length ?? 0,
    oportunidadesAbiertas,
    valorPipeline,
    pasosLeads: ESTADOS_LEAD.map((estado) => ({
      etiqueta: ETIQUETA_ESTADO_LEAD[estado],
      valor: leadsPorEstado.get(estado) ?? 0,
    })),
    pasosOportunidades: FASES_OPORTUNIDAD.map((fase) => ({
      etiqueta: ETIQUETA_FASE_OPORTUNIDAD[fase],
      valor: oportunidadesPorFase.get(fase) ?? 0,
    })),
  };
}
