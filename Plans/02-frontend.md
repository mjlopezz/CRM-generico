# Plan · Frontend

> Fase 2 del plan maestro (`Plans/00-plan-maestro.md`). Aprobado esto, se implementa con la skill `implementar`, un paso cada vez. Testeo a mano en el navegador tras cada paso.

## Objetivo

Construir los 4 apartados del CRM (Dashboard, Leads, Oportunidades, Etiquetas) como interfaz real y navegable, con la identidad visual de `design.md` (estilo ElevenLabs: canvas off-white, Waldenburg Light + Inter, pills, cards con hairline). Es la primera vez que se ve algo en pantalla.

## Qué piezas toca

- [ ] Base de datos (ya hecha en la fase 1 — no se toca)
- [x] Frontend
- [ ] Backend
- [ ] Producción

## Decisión clave: qué datos son reales y cuáles son maqueta

La fase 3 (backend) es la que construirá las rutas de API para crear/editar/mover cosas. Para no adelantar trabajo ni duplicarlo luego:

- **Lectura → real, directa a Supabase.** Las páginas (Server Components de Next.js) leerán directamente de Supabase con la `anon key` (permitido por las políticas RLS públicas de la fase 1) para mostrar los leads, etiquetas, oportunidades y notas de ejemplo ya cargados. Así el dashboard, la lista, la ficha y el pipeline muestran **datos reales**, no inventados.
- **Escritura → interfaz completa, con aviso "próximamente".** Los formularios y acciones que cambian datos (crear/editar lead, añadir nota, crear oportunidad, gestionar etiquetas) se construyen **visualmente completos y usables en pantalla**: se pueden rellenar y enviar, pero al hacerlo muestran un aviso de que se conectará en la fase de backend, sin guardar nada todavía. Se conectan de verdad en la fase 3, cuando existan las rutas `app/api/`.
- **Excepción — pipeline de oportunidades:** mover una tarjeta entre fases sí es interactivo (drag & drop) y cambia en pantalla al instante (estado local), como demo visual del comportamiento final; no persiste hasta la fase 3.

Esto cumple "frontend antes que backend" sin dejar el frontend vacío ni construir lógica de guardado que luego se tira.

## Pasos (pequeños y verificables)

1. **Arrancar el proyecto Next.js** (App Router, TypeScript, Tailwind CSS) dentro del repo existente, sin pisar `Plans/`, `docs/`, los `README.md` de carpeta ni `design.md`.
   **Se comprueba:** `npm run dev` levanta una página en `localhost:3000` sin errores.

2. **Cargar el sistema de diseño**: tokens de `design.md` como configuración de Tailwind (colores canvas/ink/hairline/gradient-*, tipografía Inter + sustituto de Waldenburg como EB Garamond, radios `pill`/`xl`, espaciados). Layout base con navegación superior (Dashboard / Leads / Oportunidades / Etiquetas).
   **Se comprueba:** una página de prueba muestra el canvas off-white, texto en Inter, un título en el serif ligero, y un botón pill — visualmente fiel a `design.md`.

3. **Conectar lectura a Supabase**: `lib/supabase.ts` (cliente con `SUPABASE_URL` + `SUPABASE_ANON_KEY` del `.env`), y una función de datos por entidad (leads con sus etiquetas, oportunidades por fase, notas por lead, catálogo de etiquetas).
   **Se comprueba:** una página de prueba imprime en pantalla los leads de ejemplo reales que ya están en Supabase (nombres, no un array vacío ni un error).

4. **Dashboard** (`app/page.tsx` o `app/dashboard/`): 3 tarjetas de métricas arriba (leads totales, oportunidades abiertas, valor total del pipeline), estilo `feature-card` de `design.md`. Debajo, en su propia card, un bloque **"Embudo"** con:
   - Un **toggle** (pill de dos opciones, "Leads" / "Oportunidades") que cambia qué embudo se muestra.
   - **Embudo de oportunidades**: pasos en el orden del enum de fase — Contactado → Propuesta → Negociación → Ganada → Perdida (las 5, tal cual).
   - **Embudo de leads**: pasos en el orden del enum de estado — Nuevo → Cualificado → Descartado (las 3, tal cual).
   - Gráfico **horizontal**, forma orgánica/suave (curva tipo "río", grosor proporcional al nº de casos en cada paso), en escala de grises secuencial (claro→oscuro conforme avanza el embudo). Entre cada dos pasos, una píldora con el **% de cambio respecto al paso anterior** ((actual − anterior) / anterior × 100), en rojo con ⚠ si es negativo. Debajo del gráfico, leyenda con punto de color + nombre del paso + nº de casos.
   - Es una visualización de solo lectura (no interactiva más allá del toggle); no requiere librería de arrastrar ni edición.
   **Se comprueba:** los números de las 3 tarjetas y los conteos por paso de ambos embudos coinciden con Supabase (contarlos a mano en el Table Editor); el toggle cambia correctamente entre el embudo de leads y el de oportunidades; los % mostrados coinciden con el cálculo manual paso a paso.

5. **Leads — lista** (`app/leads/`): tabla/listado con buscador (por nombre/email) y filtros (por estado, por etiqueta), usando `ListaLeads` + `FiltrosLeads`. Cada fila enlaza a la ficha.
   **Se comprueba:** buscar y filtrar cambian el listado correctamente sobre los datos reales; sin resultados muestra un estado vacío legible.

6. **Leads — ficha** (`app/leads/[id]/`): datos del lead, sus etiquetas, sus notas y sus oportunidades asociadas, con `FichaLead`. Formularios de "añadir nota" / "editar lead" visibles pero no conectados (ver decisión de arriba).
   **Se comprueba:** abrir un lead real de la lista muestra sus datos, etiquetas, notas y oportunidades correctos; un lead sin notas/oportunidades no rompe la página.

7. **Oportunidades — pipeline** (`app/oportunidades/`): tablero por fases (contactado/propuesta/negociación/ganada/perdida) con `PipelineOportunidades` + `TarjetaOportunidad`, mostrando título, lead, valor. Se puede **arrastrar una tarjeta entre columnas** (drag & drop) y se mueve visualmente (estado local del navegador), pero no se guarda en Supabase todavía — al recargar la página vuelve a su fase real.
   **Se comprueba:** cada oportunidad real aparece en la columna de su fase correcta y con su valor en €; arrastrar una tarjeta a otra columna la mueve en pantalla; recargar la página la devuelve a su fase real de Supabase.

8. **Etiquetas — gestión** (`app/etiquetas/`): catálogo de etiquetas con su color (`badge-pill`), con `GestionEtiquetas`. Crear/editar etiqueta es visual/maqueta en esta fase.
   **Se comprueba:** las etiquetas reales de Supabase aparecen con su color correcto.

9. **Repaso responsive y de consistencia**: comprobar los 4 apartados en móvil/tablet/desktop (breakpoints de `design.md`) y que la navegación entre ellos funciona.
   **Se comprueba:** en el navegador, redimensionar la ventana — nav a hamburguesa por debajo de 768px, grids de tarjetas colapsan, nada se corta ni desborda.

## Skills que usaremos

- `nextjs-app-router-patterns` (estructura de App Router, Server Components, carga de datos).
- `frontend-design` + `design.md` (dirección visual).
- `vercel-react-best-practices` (rendimiento).
- `supabase-postgres-best-practices` (consultas de lectura eficientes, uso correcto de la `anon key`).
- `copywriting` (textos en español de España: estados vacíos, etiquetas, microcopy).
- `dataviz` (diseño del gráfico de embudo del paso 4: forma, color, leyenda, accesibilidad).

## Decisiones ya tomadas (por el humano)

- **Proyecto Next.js**: App Router + TypeScript + Tailwind CSS (paso 1 lo arranca desde cero).
- **Formularios de escritura**: usables pero muestran aviso "próximamente" al enviar; no guardan hasta la fase 3 (backend).
- **Pipeline**: drag & drop visual entre columnas, con estado solo local (no persiste hasta la fase 3).
- **Ficha de lead**: página completa con URL propia (`/leads/[id]`), no panel lateral ni modal.
- **Dashboard — embudo**: sección aparte debajo de las 3 tarjetas de métricas (no sustituye ninguna), con toggle Leads/Oportunidades, gráfico horizontal orgánico en escala de grises, y % de cambio paso a paso — ver detalle en el paso 4.
- **Acciones de "crear" → modal**: "Nuevo lead" y "Nueva etiqueta" se abren en una ventana modal sobre la página (no en una página aparte), con el formulario dentro y botones Cancelar/Crear. Sigue mostrando el aviso "próximamente" al enviar (la escritura sigue sin conectar hasta la fase 3); solo cambia el envoltorio visual a modal, según las capturas de referencia aportadas.
- **Animaciones sutiles**: transiciones suaves (fundido + desplazamiento corto) al entrar en cada página y al abrir/cerrar un modal; hover con transición de color/elevación en filas, tarjetas y botones; pequeños detalles de estado (p. ej. una tarjeta "en movimiento" en el pipeline). Nada brusco ni decorativo de más — coherente con el tono editorial y contenido de `design.md`.

## Riesgos / dudas para el humano

- Waldenburg es una tipografía con licencia; se usará el sustituto documentado en `design.md` (EB Garamond o similar) salvo que ya tengas la licencia.
- El drag & drop del pipeline añade algo de complejidad (librería de arrastrar-soltar); si en la práctica se ve poco fiable en el paso 7, se puede simplificar a un selector de fase en la tarjeta sin perder el resto del plan.

## Hecho cuando

Los 4 apartados (Dashboard, Leads con lista y ficha, Oportunidades en pipeline, Etiquetas) están construidos, muestran datos reales de Supabase, siguen la identidad visual de `design.md`, y funcionan correctamente en móvil/tablet/desktop — comprobado a mano en el navegador.
