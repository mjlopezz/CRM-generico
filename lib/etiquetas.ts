export type EstadoLead = "nuevo" | "cualificado" | "descartado";
export type FaseOportunidad =
  | "contactado"
  | "propuesta"
  | "negociacion"
  | "ganada"
  | "perdida";

export const ESTADOS_LEAD: EstadoLead[] = ["nuevo", "cualificado", "descartado"];
export const FASES_OPORTUNIDAD: FaseOportunidad[] = [
  "contactado",
  "propuesta",
  "negociacion",
  "ganada",
  "perdida",
];

export const ETIQUETA_ESTADO_LEAD: Record<EstadoLead, string> = {
  nuevo: "Nuevo",
  cualificado: "Cualificado",
  descartado: "Descartado",
};

export const ETIQUETA_FASE_OPORTUNIDAD: Record<FaseOportunidad, string> = {
  contactado: "Contactado",
  propuesta: "Propuesta",
  negociacion: "Negociación",
  ganada: "Ganada",
  perdida: "Perdida",
};

/** Paleta de colores disponibles al crear/editar una etiqueta. */
export const COLORES_ETIQUETA: string[] = [
  "#2a9d8f",
  "#f4a261",
  "#9b5de5",
  "#457b9d",
  "#e63946",
  "#e9c46a",
  "#6c757d",
  "#bc6c25",
];
