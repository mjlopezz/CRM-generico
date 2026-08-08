# Plan · Backend (rutas de API)

> Fase 3 del plan maestro (`Plans/00-plan-maestro.md`). Aprobado esto, se implementa con la skill `implementar`, un paso cada vez. Testeo a mano en el navegador tras cada paso.

## Objetivo

Conectar de verdad todo lo que hoy es maqueta: los formularios y acciones que el frontend (fase 2) ya construyó visualmente (crear/editar lead, etiquetar, crear oportunidad, mover de fase, añadir nota) pasan de mostrar "próximamente" a guardar de verdad en Supabase, a través de rutas de API propias en `app/api/`.

## Qué piezas toca

- [ ] Base de datos (ya hecha en la fase 1 — no se toca; RLS público sigue vigente)
- [ ] Frontend (se editan los formularios/modales existentes para que llamen a la API real; no se rediseña nada)
- [x] Backend
- [ ] Producción

## Decisiones ya tomadas (por el humano)

- **Alcance completo**: leads (crear, editar, cambiar estado, asignar/quitar etiquetas), etiquetas (listar, crear), oportunidades (crear, cambiar fase, editar valor), notas (añadir), métricas — según `app/api/README.md`.
- **Lecturas siguen directas a Supabase**: el Dashboard, la lista de leads, la ficha y el pipeline siguen leyendo con `lib/datos.ts` (Server Components + `anon key`), tal como quedó en la fase 2. Esta fase no toca las lecturas, solo añade las rutas de escritura.
- **UX al guardar**: recarga simple. Al enviar un formulario, se llama a la API, se espera respuesta, se refresca la página/lista (`router.refresh()`) y se muestra un mensaje simple de éxito o error dentro del propio modal/formulario. El pipeline (que ya mueve la tarjeta en pantalla al arrastrar) pasa de "estado solo local" a confirmar el cambio contra la API tras soltar; si falla, la tarjeta vuelve a su columna.
- **Validación con `zod`**: cada ruta valida el cuerpo de la petición con un esquema zod antes de tocar la base de datos; los errores de validación devuelven 400 con un mensaje claro en español.

## Rutas a construir

| Ruta | Método | Qué hace |
|------|--------|----------|
| `app/api/leads` | POST | Crea un lead |
| `app/api/leads` | GET | Lista/busca/filtra leads *(opcional — hoy la lista ya funciona por lectura directa; se añade solo si hace falta desde algún formulario)* |
| `app/api/leads/[id]` | PATCH | Edita datos del lead y/o su estado |
| `app/api/leads/[id]/etiquetas` | POST / DELETE | Asigna / quita una etiqueta a un lead |
| `app/api/etiquetas` | GET / POST | Lista el catálogo / crea una etiqueta nueva |
| `app/api/oportunidades` | POST | Crea una oportunidad ligada a un lead |
| `app/api/oportunidades/[id]` | PATCH | Cambia la fase y/o el valor de una oportunidad |
| `app/api/notas` | POST | Añade una nota a un lead |
| `app/api/metricas` | GET | Métricas agregadas del dashboard *(por completitud del README; el Dashboard actual seguirá usando lectura directa salvo que se decida lo contrario)* |

Cada ruta:
1. Valida el body con zod.
2. Llama a Supabase con el cliente de `lib/supabase.ts`.
3. Devuelve JSON con el registro creado/editado, o un error con mensaje en español y código HTTP adecuado (400 validación, 404 no encontrado, 500 error de base de datos).

## Pasos (pequeños y verificables)

1. **Preparar la base del backend**: instalar `zod`, y crear `lib/validacion.ts` (o similar) con los esquemas compartidos (estado de lead, fase de oportunidad, etc. reutilizando los enums de `lib/etiquetas.ts`). Crear un helper pequeño de respuesta de error uniforme para todas las rutas.
   **Se comprueba:** el proyecto compila (`npm run build` o `npm run dev` sin errores) tras instalar la dependencia.

2. **Leads: crear y editar** — `app/api/leads` (POST) y `app/api/leads/[id]` (PATCH). Conectar `FormularioLead.tsx` / `NuevoLeadModal.tsx` / `EditarLeadModal.tsx` para que llamen a estas rutas en vez de mostrar el aviso "próximamente".
   **Se comprueba:** crear un lead nuevo desde el modal lo hace aparecer en la lista de leads tras refrescar; editar un lead existente (p. ej. su estado) se refleja en su ficha; enviar el formulario con un campo obligatorio vacío muestra un error claro sin guardar nada.

3. **Leads: etiquetas** — `app/api/leads/[id]/etiquetas` (POST/DELETE). Conectar la gestión de etiquetas de un lead en `FichaLead.tsx`.
   **Se comprueba:** añadir/quitar una etiqueta desde la ficha de un lead se refleja ahí mismo tras refrescar y también en la fila de ese lead en la lista.

4. **Etiquetas: catálogo** — `app/api/etiquetas` (GET/POST). Conectar `FormularioEtiqueta.tsx` / `NuevaEtiquetaModal.tsx` / `GestionEtiquetas.tsx`.
   **Se comprueba:** crear una etiqueta nueva (nombre + color) aparece en el catálogo de `/etiquetas` y está disponible para asignar a un lead; crear una con un nombre repetido muestra un error claro (por el `unique` de la tabla).

5. **Oportunidades: crear y editar valor** — `app/api/oportunidades` (POST) y `app/api/oportunidades/[id]` (PATCH, para valor). Conectar `FormularioOportunidad.tsx` / `NuevaOportunidadModal.tsx`.
   **Se comprueba:** crear una oportunidad desde la ficha de un lead la hace aparecer en la columna correcta del pipeline tras refrescar `/oportunidades`, con el lead y valor correctos.

6. **Oportunidades: mover de fase (pipeline)** — usa `app/api/oportunidades/[id]` (PATCH, fase). Conectar `PipelineOportunidades.tsx` / `TarjetaOportunidad.tsx` para que, al soltar una tarjeta en otra columna, se confirme el cambio contra la API; si falla, la tarjeta vuelve a su columna original y se muestra un aviso.
   **Se comprueba:** arrastrar una tarjeta a otra columna y **recargar la página** mantiene la nueva fase (ya no vuelve a la fase antigua, a diferencia de la fase 2); forzar un error (p. ej. cortando la red) hace que la tarjeta vuelva visualmente a su columna.

7. **Notas** — `app/api/notas` (POST). Conectar `FormularioNota.tsx` / `NuevaNotaModal.tsx` en `FichaLead.tsx`.
   **Se comprueba:** añadir una nota desde la ficha de un lead aparece en su lista de notas (más reciente primero) tras refrescar.

8. **Métricas** — `app/api/metricas` (GET), reutilizando la lógica de `obtenerMetricasDashboard` de `lib/datos.ts`. Ruta disponible por completitud del alcance, aunque el Dashboard actual siga con lectura directa.
   **Se comprueba:** llamar a `GET /api/metricas` a mano (navegador o `curl`) devuelve el mismo JSON de métricas que se ve en el Dashboard.

9. **Repaso de errores y mensajes**: revisar que las 8 rutas devuelven mensajes de error consistentes y en español de España (obligatorio vacío, formato inválido, id inexistente, fallo de base de datos), y que todos los formularios conectados muestran esos mensajes de forma legible sin romper el modal/página.
   **Se comprueba:** provocar a propósito 2-3 errores típicos (campo vacío, lead_id inexistente, nombre de etiqueta repetido) en distintos formularios y comprobar que cada uno explica el problema con claridad, sin pantallazos técnicos ni la app rota.

## Skills que usaremos

- `nextjs-app-router-patterns` (Route Handlers, convenciones de `app/api/`).
- `supabase-postgres-best-practices` (escrituras seguras, manejo de errores de Postgres/constraints).
- `vercel-react-best-practices` (formularios, estado de carga/envío en cliente sin sobre-ingeniería).

## Riesgos / dudas para el humano

- **RLS sigue público**: las rutas de API usan la misma `anon key` que ya podía escribir directamente (fase 1). El backend centraliza y valida la lógica, pero no es una barrera de seguridad adicional real sin login — coherente con la decisión ya tomada en `01-modelo-datos.md`.
- El pipeline pasa de "solo visual" a "confirma contra el servidor al soltar"; si la conexión falla justo al soltar una tarjeta, el usuario verá el pequeño rebote de vuelta a su columna — es el comportamiento esperado, no un bug.
- No se incluye borrar leads/oportunidades/notas/etiquetas en esta fase (no estaba en el alcance del frontend actual); si se necesita, sería un paso adicional menor sobre estas mismas rutas.

## Hecho cuando

Los 5 formularios/acciones que hoy son maqueta (crear/editar lead, gestionar etiquetas del lead, catálogo de etiquetas, crear oportunidad, mover de fase en el pipeline, añadir nota) guardan de verdad en Supabase a través de `app/api/`, con validación y mensajes de error en español — comprobado a mano en el navegador para cada uno, incluyendo al menos un caso de error por formulario.
