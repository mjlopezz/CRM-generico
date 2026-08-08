# Plan · Producción (publicar en Vercel desde GitHub)

> Fase 4 del plan maestro (`Plans/00-plan-maestro.md`), la última. Aprobado esto, se implementa con la skill `implementar`, un paso cada vez. Testeo a mano en el navegador (esta vez en la URL pública, no en localhost) tras cada paso.

## Objetivo

Publicar el CRM para que sea accesible por un enlace real de internet, conectado a la misma base de datos de Supabase que ya se usa en local. Es la última pieza: cierra el ciclo "planear → implementar → probar" que se ha seguido en las fases 1-3.

## Qué piezas toca

- [ ] Base de datos (ya hecha — no se toca; se reutiliza la misma en producción)
- [ ] Frontend (ya hecho — no se toca)
- [ ] Backend (ya hecho — no se toca)
- [x] Producción

## Decisiones ya tomadas (por el humano)

- **Repositorio de GitHub:** ya existe, vacío — `https://github.com/mjlopezz/CRM-generico` (público, rama por defecto `main`). Se sube el código tal cual está ahora (fases 1-3 completas).
- **Cómo se conecta Vercel:** este entorno no tiene el CLI de Vercel instalado ni un conector (MCP) de Vercel — solo GitHub y Supabase. Conectar Vercel requiere iniciar sesión con tu cuenta en el navegador, algo que no se puede hacer desde aquí. Por eso: **yo subo el código a GitHub, y te doy la guía paso a paso para conectar ese repo a tu cuenta de Vercel** desde su web (importar proyecto → variables de entorno → publicar). Si en algún paso prefieres que instale el CLI de `vercel` para que lo hagamos por terminal, se puede cambiar sobre la marcha (tendrías que ejecutar `vercel login` tú mismo, porque abre el navegador).
- **Variables de entorno en Vercel:** las mismas dos que ya tienes en tu `.env` local (`SUPABASE_URL` y `SUPABASE_ANON_KEY`), copiadas tal cual a la configuración del proyecto en Vercel. Nunca se sube el `.env` real a GitHub (sigue en `.gitignore`).
- **Base de datos:** se reutiliza el mismo proyecto de Supabase de las fases 1-3 (no se crea uno nuevo para producción); es coherente con que esta v1 no tiene entornos separados de desarrollo/producción.

## Pasos (pequeños y verificables)

1. **Primer commit y subida a GitHub**: hacer el primer commit de todo el proyecto (código de las fases 1-3, `Plans/`, `docs/`, `design.md`, `CLAUDE.md`, `AGENTS.md` — todo excepto lo que ya excluye `.gitignore`) y subirlo a la rama `main` de `https://github.com/mjlopezz/CRM-generico`.
   **Se comprueba:** el repo en GitHub deja de estar vacío y muestra todos los archivos del proyecto; `.env` NO aparece en la lista de archivos subidos.

2. **Guía para conectar Vercel** (la haces tú, con instrucciones exactas que te doy en el momento): entrar en vercel.com con tu cuenta, "Add New Project", importar `mjlopezz/CRM-generico`, y en la pantalla de configuración añadir las variables de entorno `SUPABASE_URL` y `SUPABASE_ANON_KEY` (los mismos valores que en tu `.env` local) antes de pulsar "Deploy".
   **Se comprueba:** Vercel termina el primer despliegue en verde ("Ready") y te da una URL pública (algo como `crm-generico.vercel.app`).

3. **Probar la app publicada**: abrir la URL pública que te da Vercel y repetir un recorrido básico — ver el Dashboard con números reales, abrir la lista de leads, crear un lead de prueba, comprobar que aparece, y borrarlo desde Supabase si no quieres dejarlo.
   **Se comprueba:** la web pública se comporta igual que en local: mismos datos (misma base de Supabase), crear/editar/notas/etiquetas/pipeline funcionan de verdad en la URL pública.

4. **Despliegue continuo**: confirmar que un cambio nuevo subido a `main` en GitHub dispara automáticamente un nuevo despliegue en Vercel (esto viene activado por defecto al importar un repo de GitHub, no hay que configurar nada aparte).
   **Se comprueba:** hacer un cambio pequeño y sin riesgo (p. ej. un texto), subirlo a `main`, y ver en el panel de Vercel que arranca un despliegue nuevo solo, sin que tengas que pulsar nada.

## Skills que usaremos

- Ninguna skill de dominio específica; se usa el conector de GitHub (ya autorizado) para el paso 1, y la web de Vercel a mano para los pasos 2-4.

## Riesgos / dudas para el humano

- **RLS público:** igual que en local, las políticas de Supabase permiten leer/escribir con la `anon key`, que ahora también viaja en el código público desplegado. Es la misma decisión ya tomada en la fase 1 (sin login en esta v1); si el CRM pasa a usarse con datos reales sensibles, habría que revisarlo antes de considerarlo "producción real".
- **Repo público:** el código (no las claves, que van aparte en variables de entorno de Vercel) será visible para cualquiera en GitHub. Si prefieres que sea privado, dímelo antes del paso 1 y lo cambio.
- Si más adelante quieres un dominio propio en vez del subdominio `.vercel.app`, es un paso aparte dentro de la configuración de Vercel (no incluido aquí).

## Hecho cuando

El código está en `main` de `https://github.com/mjlopezz/CRM-generico`, el proyecto está desplegado en Vercel con las variables de entorno correctas, la URL pública funciona igual que en local (probado a mano: dashboard, leads, oportunidades, etiquetas, notas), y un cambio nuevo en `main` dispara un despliegue automático.
