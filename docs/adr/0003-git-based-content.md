# ADR 0003: Contenido en Git con Nuxt Content y Zod

- **Estado:** aceptada
- **Fecha:** 2026-11-29
- **Fase:** 1

## Contexto

El contenido profesional debe ser versionable, validable y consumible por herramientas futuras sin introducir un CMS ni una base de datos.

## Decisión

- Usar Nuxt Content v3 con colecciones tipadas.
- Validar cada colección con Zod en build.
- Guardar el contenido en `content/en/` y `content/es/`.
- Mantener una sola fuente de verdad en Git.
- Exportar JSON Resume y un snapshot público cuando el contenido esté estable.

## Consecuencias

- Un documento inválido detiene el build.
- El historial de cambios del contenido queda en Git.
- No hay servicios externos ni migraciones.
- El contenido en dos idiomas se mantiene con un script de paridad.

## Alternativas descartadas

- **CMS headless:** añade infraestructura y dependencia externa.
- **Base de datos:** sobredimensionado para un portafolio.
- **Markdown manual sin validación:** más frágil y con peor DX.

## Verificación

- Fase 3 implementará `content.config.ts` y los schemas.
