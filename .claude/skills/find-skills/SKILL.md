---
name: find-skills
description: Buscar y reutilizar skills del marketplace skills.sh en vez de escribirlas desde cero. USE WHEN falta una capacidad en el proyecto, el usuario dice "busca una skill para X", "hay alguna skill que", o quieres añadir una habilidad nueva (integración, formato, herramienta) sin reinventarla.
---

# find-skills — Traer skills del marketplace

La idea central del kit: **no reinventes capacidades, búscalas y enchúfalas.** Hay un marketplace de skills (skills.sh y otros) con miles de habilidades ya hechas: conectar con Stripe, mandar emails, generar PDFs, scrapear webs, etc.

## Cuándo usar esta skill

Cuando el proyecto necesita algo que no sabe hacer todavía y probablemente alguien ya lo resolvió. Ejemplos: "quiero cobrar con Stripe", "quiero mandar un email cuando llega un lead", "quiero exportar la lista a Excel".

## El flujo

1. **Describe lo que necesitas** en una frase ("enviar un email de aviso cuando llega un lead nuevo").
2. **Busca** en el marketplace:
   - skills.sh (catálogo web de skills)
   - O pídele a Claude Code que busque con su buscador de skills (`/find-skills` o skills equivalentes).
3. **Evalúa** 2-3 candidatas: ¿qué hace exactamente?, ¿está mantenida?, ¿pide claves o cuentas?
4. **Instala** la elegida copiándola en `.claude/skills/<nombre>/`.
5. **Compruébalo**: Claude Code la detecta automáticamente y ya puede usarla. Pídele que la use en una prueba pequeña.

## Reglas

- **Reutilizar > reinventar.** Antes de pedir código a medida, mira si hay skill.
- **Revisa lo que instalas.** Una skill puede pedir claves o tocar servicios. Lee qué hace antes de enchufarla. Las claves van siempre en `.env` (ver skill `supabase`).
- **Una skill = una capacidad clara.** Si una skill hace demasiado o no se entiende, descártala.

## Para el alumno

Esto es como una tienda de apps para tu IA: en vez de programar cada cosa, le añades "extensiones" que ya funcionan. Tu trabajo es elegir la buena y comprobar que hace lo que dice.
