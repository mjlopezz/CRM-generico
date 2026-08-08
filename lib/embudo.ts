/**
 * Rampa ordinal (un solo tono, claro→oscuro) validada con el validador de la skill
 * `dataviz` (--ordinal): monotonía de luminosidad, contraste del extremo claro ≥ 2:1
 * sobre superficie blanca, y dispersión de tono < 40°. 5 pasos; los embudos con menos
 * pasos toman un subconjunto equiespaciado para quedar siempre dentro de la misma rampa.
 */
const RAMPA_EMBUDO = ["#b0aca5", "#8a8680", "#64605b", "#3d3935", "#171310"];

export type PasoEmbudo = { etiqueta: string; valor: number };

export type PasoEmbudoCalculado = PasoEmbudo & {
  color: string;
  cambioPct: number | null;
};

function colorParaPaso(indice: number, total: number): string {
  if (total <= 1) return RAMPA_EMBUDO[0];
  const posicion = Math.round((indice * (RAMPA_EMBUDO.length - 1)) / (total - 1));
  return RAMPA_EMBUDO[posicion];
}

/** Añade color (rampa ordinal) y % de cambio respecto al paso anterior a cada paso. */
export function calcularPasosEmbudo(pasos: PasoEmbudo[]): PasoEmbudoCalculado[] {
  return pasos.map((paso, indice) => {
    const anterior = indice > 0 ? pasos[indice - 1].valor : null;
    const cambioPct =
      anterior === null || anterior === 0
        ? null
        : ((paso.valor - anterior) / anterior) * 100;

    return {
      ...paso,
      color: colorParaPaso(indice, pasos.length),
      cambioPct,
    };
  });
}
