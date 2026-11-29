# ADR 0001: Internacionalización con `@nuxtjs/i18n`

- **Estado:** aceptada
- **Fecha:** 2026-11-29
- **Fase:** 1 (adelantada desde Fase 4)

## Contexto

El sitio será bilingüe: inglés por defecto en `/` y español en `/es`. Las rutas en español usan slugs traducidos (`/es/proyectos`, `/es/habilidades`, etc.), decididos en `docs/architecture/routes.md`.

Sin un módulo, cada página tendría que existir dos veces (una por idioma), con enlaces, `hreflang`, `lang` y selector de idioma escritos a mano.

## Decisión

Usar `@nuxtjs/i18n` 10.x con:

- `strategy: 'prefix_except_default'`: inglés sin prefijo, español con `/es`.
- `customRoutes: 'config'`: los slugs traducidos se declaran en el bloque `pages` de `nuxt.config.ts`.
- Textos de interfaz en `i18n/locales/en.json` y `i18n/locales/es.json`.
- `useLocaleHead()` en `app/app.vue`, aplicado con `useHead`, para `lang`, `dir` y `hreflang`.
- `SwitchLocalePathLink` dentro de un slot personalizado de `UDropdownMenu` para el selector de idioma del header.
- `detectBrowserLanguage` desactivado: el idioma depende de la URL, no del navegador. Esto evita redirecciones inesperadas y mantiene la home predecible para buscadores.

## Consecuencias

- Cada página se escribe una sola vez en `app/pages/`. El idioma cambia por ruta, no por archivo.
- El contenido profesional sigue en `content/en/` y `content/es/` (ver `docs/architecture/content-model.md`). El módulo gestiona solo la interfaz.
- Cualquier página nueva debe declarar sus slugs en `pages` antes de enlazarse con `localePath()`.
- Añadir un tercer idioma requiere: entrada en `locales`, diccionario en `i18n/locales/` y slugs en `pages`.
- Dependencia nueva: `@nuxtjs/i18n` (versión verificada 10.7.0 con Nuxt 4.7).

## Alternativas descartadas

- **Dos árboles de páginas (`pages/en/`, `pages/es/`):** duplica código y riesgo de desincronización.
- **Solo contenido bilingüe sin módulo:** no resuelve rutas, `hreflang` ni cambio de idioma.
- **i18n en Fase 4 como estaba planeado:** reestructurar páginas después tiene un coste alto.

## Verificación

- `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan.
- `/` devuelve `lang="en"`. `/es` devuelve `lang="es"` y textos en español.
- `hreflang` emitido: `x-default`, `en` y `es`, con sus URLs.
- Rutas no definidas (`/fr`) devuelven 404.
- Prueba E2E con Playwright:
  - `/projects` → `/es/proyectos` → `/projects`
  - `/es/habilidades` → `/skills`
  - Drawer: `/es/habilidades` → `/es/formacion`
