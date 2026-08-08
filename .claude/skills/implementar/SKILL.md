---
name: implementar
description: Implementa UNA fase del plan de Plans/ (un trozo pequeño y revisable), sin saltarse pasos ni adelantarse. USAR después de tener el plan aprobado, fase a fase.
---

# Implementar

Construye lo planificado, una fase cada vez. Nada de volcados gigantes: pasos cortos que el humano pueda revisar.

## Cuándo usarla

Después de que `crear-plan` haya dejado un plan en `Plans/` y el humano lo haya aprobado.

## Cómo implementar

1. **Abre el plan** en `Plans/` y coge **la siguiente fase no hecha**. Solo esa.
2. **Reutiliza skills antes de escribir desde cero:**
   - Base de datos (tablas, RLS, Postgres) → skill `supabase-postgres-best-practices`.
   - Estructura y patrones de Next.js → skill `nextjs-app-router-patterns` (+ `vercel-react-best-practices`).
   - Pantallas y estilo → skill `frontend-design` + `design.md`.
   - Textos y copy → skill `copywriting`.
   - ¿Falta una capacidad? → skill `find-skills` (busca en skills.sh y enchúfala).
3. **Haz cambios pequeños** y explica en una frase qué tocas y por qué.
4. **No te adelantes:** no empieces el frontend si el modelo de datos no está hecho y probado.
5. Al terminar la fase, **pídele al humano que la pruebe** (abre la web y comprueba). El testeo es manual: no hay skill de testear. No des nada por bueno sin que el humano lo confirme.

## Reglas

- Secretos en `.env`, nunca en el código. `.env` no se sube (está en `.gitignore`).
- `service_role` de Supabase jamás en el frontend. RLS activado. Ver skill `supabase-postgres-best-practices`.
- Español de España en la interfaz. Sin emojis salvo petición.
- Si a mitad ves que el plan estaba mal, **vuelve a `crear-plan`**: se cambia el plan, no se improvisa el código.

## Salida

La fase implementada + "Fase N hecha. Pruébala tú (abre la web) y, si va bien, sigo con la siguiente."
