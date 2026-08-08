"use client";

import { useId, useMemo, useState } from "react";
import { calcularPasosEmbudo, type PasoEmbudo } from "@/lib/embudo";

type EmbudoProps = {
  pasosLeads: PasoEmbudo[];
  pasosOportunidades: PasoEmbudo[];
};

const ANCHO = 1000;
const ALTO = 220;
const MEDIO_Y = ALTO / 2;
const MEDIO_MAX = MEDIO_Y - 34;
const MEDIO_MIN = 12;

/** Catmull-Rom → Bézier, sin el "M" inicial: para encadenar tramos de una misma ruta. */
function comandosCurva(puntos: [number, number][]): string {
  let d = "";
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[i - 1] ?? puntos[i];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function rutaSilueta(mediosAltos: number[]): string {
  const n = mediosAltos.length;
  const centrosX = mediosAltos.map((_, i) => ((i + 0.5) / n) * ANCHO);

  const arriba: [number, number][] = [
    [0, MEDIO_Y - mediosAltos[0]],
    ...centrosX.map((x, i): [number, number] => [x, MEDIO_Y - mediosAltos[i]]),
    [ANCHO, MEDIO_Y - mediosAltos[n - 1]],
  ];
  const abajo: [number, number][] = [
    [0, MEDIO_Y + mediosAltos[0]],
    ...centrosX.map((x, i): [number, number] => [x, MEDIO_Y + mediosAltos[i]]),
    [ANCHO, MEDIO_Y + mediosAltos[n - 1]],
  ];
  const abajoInvertido = [...abajo].reverse();

  return (
    `M ${arriba[0][0]},${arriba[0][1]}` +
    comandosCurva(arriba) +
    ` L ${abajoInvertido[0][0]},${abajoInvertido[0][1]}` +
    comandosCurva(abajoInvertido) +
    " Z"
  );
}

export default function Embudo({ pasosLeads, pasosOportunidades }: EmbudoProps) {
  const [vista, setVista] = useState<"leads" | "oportunidades">("oportunidades");
  const idClip = useId();

  const pasos = useMemo(
    () =>
      calcularPasosEmbudo(vista === "leads" ? pasosLeads : pasosOportunidades),
    [vista, pasosLeads, pasosOportunidades],
  );

  const valorMaximo = Math.max(...pasos.map((p) => p.valor), 1);
  const mediosAltos = pasos.map(
    (p) => MEDIO_MIN + (p.valor / valorMaximo) * (MEDIO_MAX - MEDIO_MIN),
  );
  const d = rutaSilueta(mediosAltos);
  const n = pasos.length;
  const limites = Array.from({ length: n + 1 }, (_, i) => (i / n) * ANCHO);

  return (
    <div className="rounded-xl border border-hairline bg-surface-card p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-title-md text-ink">Embudo</h2>
        <div className="inline-flex rounded-pill bg-surface-strong p-1">
          {(["leads", "oportunidades"] as const).map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => setVista(opcion)}
              className={`rounded-pill px-4 py-1.5 text-button capitalize transition-colors ${
                vista === opcion
                  ? "bg-primary text-on-primary"
                  : "text-body hover:text-ink"
              }`}
              aria-pressed={vista === opcion}
            >
              {opcion === "leads" ? "Leads" : "Oportunidades"}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-6">
        <svg
          viewBox={`0 0 ${ANCHO} ${ALTO}`}
          className="w-full"
          role="img"
          aria-label={`Embudo de ${vista}: ${pasos
            .map((p) => `${p.etiqueta} ${p.valor}`)
            .join(", ")}`}
        >
          {pasos.map((paso, i) => (
            <clipPath key={paso.etiqueta} id={`${idClip}-${i}`}>
              <rect x={limites[i]} y={0} width={limites[i + 1] - limites[i]} height={ALTO} />
            </clipPath>
          ))}
          {pasos.map((paso, i) => (
            <path
              key={paso.etiqueta}
              d={d}
              fill={paso.color}
              clipPath={`url(#${idClip}-${i})`}
            />
          ))}
          {limites.slice(1, -1).map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1={18}
              y2={ALTO - 18}
              stroke="var(--color-hairline-strong)"
              strokeWidth={1}
            />
          ))}
        </svg>

        {limites.slice(1, -1).map((x, i) => {
          const cambio = pasos[i + 1].cambioPct;
          const esNegativo = cambio !== null && cambio < 0;
          const texto =
            cambio === null
              ? "—"
              : `${cambio > 0 ? "+" : ""}${Math.round(cambio)}%`;
          return (
            <div
              key={x}
              className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-pill border border-hairline-strong bg-surface-card px-2.5 py-1 text-caption shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
              style={{ left: `${(x / ANCHO) * 100}%` }}
            >
              {esNegativo && (
                <span aria-hidden className="text-error">
                  ⚠
                </span>
              )}
              <span className={esNegativo ? "text-error" : "text-ink"}>{texto}</span>
            </div>
          );
        })}
      </div>

      <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        {pasos.map((paso) => (
          <div key={paso.etiqueta} className="flex items-center gap-2">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: paso.color }}
              aria-hidden
            />
            <dt className="text-body-sm text-body">{paso.etiqueta}</dt>
            <dd className="text-body-sm text-muted">{paso.valor}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
