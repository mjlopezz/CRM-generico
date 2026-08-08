import { z } from "zod";
import { ESTADOS_LEAD, FASES_OPORTUNIDAD } from "@/lib/etiquetas";

/** Campo de texto obligatorio: mismo mensaje en español tanto si falta como si llega vacío. */
function campoObligatorio(mensaje: string) {
  return z.string({ error: mensaje }).trim().min(1, mensaje);
}

export const esquemaCrearLead = z.object({
  nombre: campoObligatorio("el nombre es obligatorio"),
  email: z.string().trim().email("email no válido").nullish().or(z.literal("")),
  telefono: z.string().trim().nullish().or(z.literal("")),
  empresa: z.string().trim().nullish().or(z.literal("")),
  estado: z.enum(ESTADOS_LEAD, { error: "estado no válido" }).default("nuevo"),
  origen: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaEditarLead = z.object({
  nombre: campoObligatorio("el nombre es obligatorio").optional(),
  email: z.string().trim().email("email no válido").nullish().or(z.literal("")),
  telefono: z.string().trim().nullish().or(z.literal("")),
  empresa: z.string().trim().nullish().or(z.literal("")),
  estado: z.enum(ESTADOS_LEAD, { error: "estado no válido" }).optional(),
  origen: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaEtiquetaDeLead = z.object({
  etiqueta_id: campoObligatorio("la etiqueta es obligatoria"),
});

export const esquemaCrearEtiqueta = z.object({
  nombre: campoObligatorio("el nombre es obligatorio"),
  color: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaEditarEtiqueta = z.object({
  nombre: campoObligatorio("el nombre es obligatorio").optional(),
  color: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaCrearOportunidad = z.object({
  lead_id: campoObligatorio("el lead es obligatorio"),
  titulo: campoObligatorio("el título es obligatorio"),
  valor: z.coerce.number().nonnegative("el valor no puede ser negativo").nullish(),
  fase: z.enum(FASES_OPORTUNIDAD, { error: "fase no válida" }).default("contactado"),
  cierre_estimado: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaEditarOportunidad = z.object({
  titulo: campoObligatorio("el título es obligatorio").optional(),
  valor: z.coerce.number().nonnegative("el valor no puede ser negativo").nullish(),
  fase: z.enum(FASES_OPORTUNIDAD, { error: "fase no válida" }).optional(),
  cierre_estimado: z.string().trim().nullish().or(z.literal("")),
});

export const esquemaCrearNota = z.object({
  lead_id: campoObligatorio("el lead es obligatorio"),
  texto: campoObligatorio("el texto es obligatorio"),
});
