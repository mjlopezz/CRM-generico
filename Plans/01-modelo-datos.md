# Plan · Modelo de datos (Supabase)

> Fase 1 del plan maestro (`Plans/00-plan-maestro.md`). Aprobado esto, se implementa con la skill `implementar`.

## Objetivo

Crear en Supabase las 5 tablas del CRM (leads, etiquetas, lead_etiquetas, oportunidades, notas), con sus relaciones, tipos de estado/fase controlados, seguridad (RLS) y unos datos de ejemplo — para que el resto de fases (frontend y backend) tengan una base de datos real sobre la que trabajar.

## Qué piezas toca

- [x] Base de datos (Supabase / Postgres)
- [ ] Frontend
- [ ] Backend
- [ ] Producción

## Decisiones ya tomadas (por el humano)

- **Acceso (RLS):** RLS activado en las 5 tablas, pero con políticas **públicas** (la `anon key` puede leer y escribir libremente). No hay login en esta v1; se endurecerá si algún día se añade autenticación.
- **Estado de lead:** `nuevo` / `cualificado` / `descartado`.
- **Fase de oportunidad:** `contactado` / `propuesta` / `negociacion` / `ganada` / `perdida`.
- **Identificadores:** `uuid` autogenerado (`gen_random_uuid()`) en las 5 tablas.
- **Datos de ejemplo:** sí — unos pocos leads, etiquetas, oportunidades y notas de prueba, para ver algo real al construir el frontend.

## Pasos (pequeños y verificables)

1. **Comprobar la conexión con Supabase** (MCP) y confirmar el proyecto correcto (nombre, región) antes de tocar nada.
   **Se comprueba:** `claude mcp list` muestra `✓ Connected supabase`, y se lista el proyecto/las tablas actuales (si hay alguna) antes de crear nada.

2. **Crear los tipos controlados (enums)**: `estado_lead` (nuevo/cualificado/descartado) y `fase_oportunidad` (contactado/propuesta/negociacion/ganada/perdida).
   **Se comprueba:** los tipos aparecen en Supabase (Database → Types) con esos valores exactos.

3. **Crear la tabla `leads`**: `id` (uuid, PK), `nombre`, `email`, `telefono`, `empresa`, `estado` (usa el enum, por defecto `nuevo`), `origen`, `created_at` (por defecto ahora).
   **Se comprueba:** la tabla existe en Table Editor con esas columnas y tipos correctos.

4. **Crear la tabla `etiquetas`**: `id` (uuid, PK), `nombre` (único), `color`.
   **Se comprueba:** existe la tabla; insertar dos etiquetas con el mismo nombre debe fallar (por el `unique`).

5. **Crear la tabla puente `lead_etiquetas`**: `lead_id` (FK → leads, on delete cascade), `etiqueta_id` (FK → etiquetas, on delete cascade), clave primaria compuesta (lead_id + etiqueta_id) para evitar duplicados.
   **Se comprueba:** se puede vincular un lead con varias etiquetas y una etiqueta a varios leads; insertar el mismo par dos veces falla.

6. **Crear la tabla `oportunidades`**: `id` (uuid, PK), `lead_id` (FK → leads, on delete cascade), `titulo`, `valor` (numérico, en euros), `fase` (usa el enum, por defecto `contactado`), `cierre_estimado` (fecha), `created_at`.
   **Se comprueba:** un lead puede tener varias oportunidades; borrar el lead borra sus oportunidades (cascade).

7. **Crear la tabla `notas`**: `id` (uuid, PK), `lead_id` (FK → leads, on delete cascade), `texto`, `created_at`.
   **Se comprueba:** un lead puede tener varias notas; borrar el lead borra sus notas (cascade).

8. **Activar RLS en las 5 tablas y crear políticas públicas** (select/insert/update/delete permitidos para el rol `anon`/`authenticated`), según lo decidido.
   **Se comprueba:** en Supabase, cada tabla muestra "RLS enabled" y al menos una política activa; una consulta de prueba con la `anon key` puede leer y escribir sin error.

9. **Insertar datos de ejemplo (seed)**: 3-4 leads variados (distintos estados), 3-4 etiquetas (con color), algunas relaciones lead-etiqueta, 2-3 oportunidades en distintas fases, y un par de notas.
   **Se comprueba:** los datos aparecen en Table Editor y las relaciones (lead con sus etiquetas/oportunidades/notas) se ven correctas al consultar con un JOIN.

10. **Revisión final**: repasar juntas las 5 tablas, tipos, relaciones y RLS con el MCP de Supabase (listar tablas y políticas) y confirmar que coincide con el modelo de datos del plan maestro.
    **Se comprueba:** un `SELECT` de prueba que una las 5 tablas (por ejemplo, un lead con sus etiquetas, su oportunidad y su última nota) devuelve resultados coherentes.

## Skills que usaremos

- `supabase-postgres-best-practices` (buenas prácticas de esquema, tipos, índices y RLS).
- MCP de Supabase (para crear las tablas y verificar el resultado).

## Riesgos / dudas para el humano

- **El MCP de Supabase necesita autorización en esta sesión.** Antes de implementar esta fase, hay que conectarlo (ver `docs/conectores.md`) o autorizarlo por `/mcp` en una sesión interactiva; si no, no se puede ejecutar nada de este plan.
- **RLS con políticas públicas** significa que, técnicamente, cualquiera con la `anon key` (que va en el frontend) podría leer y escribir en las tablas directamente, sin pasar por el backend. Es una decisión consciente para esta v1 sin login; si el CRM se usa con datos sensibles reales, habría que revisarlo (login + políticas por usuario) antes de ir a producción real.
- Los nombres de las 5 tablas, columnas y valores de los enums quedan fijados aquí tal como están en el plan maestro; si luego hace falta añadir un campo, será un ajuste menor sobre este mismo modelo.

## Hecho cuando

Las 5 tablas (`leads`, `etiquetas`, `lead_etiquetas`, `oportunidades`, `notas`) existen en Supabase, con los tipos, relaciones (FKs y cascadas) y RLS descritos arriba, tienen datos de ejemplo, y una consulta que las une todas devuelve resultados correctos — comprobado en el Table Editor / SQL Editor de Supabase.
