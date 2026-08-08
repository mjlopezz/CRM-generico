---
name: crear-plan
description: Convierte un objetivo grande en un plan por fases (arquitectura -> modelo de datos -> frontend -> backend -> producción) y lo guarda en Plans/. USAR al empezar el proyecto o una funcionalidad nueva, ANTES de tocar código.
---

# Crear plan

Nada serio se construye sin un plan escrito y aprobado. Esta skill convierte un objetivo en un plan claro, por fases, que el humano puede leer y aprobar.

## Cuándo usarla

- Al arrancar el proyecto (el "plan maestro").
- Antes de cualquier funcionalidad nueva ("añade login", "exporta los leads a CSV").
- Cuando el humano dice "planifícalo" o estás en plan mode (Shift+Tab).

## Cómo hacer el plan

1. **Entiende el objetivo.** Si falta información, pregunta antes de planear. ¿Qué hay que conseguir? ¿Para quién?
2. **Define la arquitectura primero.** ¿Qué piezas toca (frontend, backend, base de datos)? ¿Qué funcionalidades concretas?
3. **Trocea en fases pequeñas y verificables**, en este orden por defecto:
   1. **Modelo de datos** — qué tablas y columnas (Supabase). Es la base; lo demás cuelga de aquí.
   2. **Frontend** — las pantallas, siguiendo `design.md`.
   3. **Backend** — las rutas de API que conectan frontend y base de datos.
   4. **Producción** — publicar en Vercel.
4. **Cada fase debe poder testearse sola.** Si una fase no se puede comprobar, trocéala más.
5. **Escribe el plan en `Plans/`** con un nombre numerado (`Plans/01-modelo-datos.md`, etc.). Usa `Plans/PLANTILLA.md` como base.

## Reglas

- Un plan es lenguaje natural, no código. El humano tiene que entenderlo sin programar.
- Cada paso dice QUÉ se hace y CÓMO se comprobará.
- **No implementes nada en esta skill.** Solo planeas. La implementación es de la skill `implementar`, fase a fase, tras aprobación.
- Marca las dudas y decisiones abiertas al final, para que el humano decida.

## Salida

Un archivo en `Plans/` y un resumen en una frase: "Plan listo en `Plans/NN-xxx.md`: N fases. ¿Lo apruebas o ajusto algo?".
