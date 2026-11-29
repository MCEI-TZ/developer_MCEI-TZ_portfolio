# Shell del sitio

> Tarea 1.6 de Fase 1 (issue #4). Implementación en `app/layouts/default.vue` y `app/components/layout/`.

## Estructura

```text
┌──────────────────────────────────────────┐
│ Skip link (solo teclado)                 │
├──────────────────────────────────────────┤
│ SiteHeader                               │
│  Logo · Nav · Locale · Color mode        │
├──────────────────────────────────────────┤
│ main#main-content                         │
│  Página activa                            │
├──────────────────────────────────────────┤
│ SiteFooter                               │
│  Copyright · GitHub                       │
└──────────────────────────────────────────┘
```

## Header

- `UHeader` con `UNavigationMenu`.
- Ocho enlaces visibles en escritorio: Proyectos, Experiencia, Stack, Formación, Logros, Sobre mí, Contacto y CV.
- Móvil: mismo menú en vertical dentro del slot `#body`.
- `LocaleSwitcher` muestra el idioma alternativo.
- `UColorModeButton` cambia entre claro y oscuro.

## Footer

- `UFooter`.
- Copyright con año actual.
- Enlace a GitHub con `aria-label`.

## Accesibilidad

- El skip link es el primer elemento enfocable.
- `main` tiene `id="main-content"` para el skip link.
- El header y el footer usan componentes accesibles de Nuxt UI.
- Los enlaces de navegación usan `NuxtLink` y `localePath`.
- El idioma del documento lo gestiona `@nuxtjs/i18n` con `useLocaleHead()`.

## Pendiente

- Validar que los ocho enlaces caben en 1024 px cuando el contenido real reemplace los placeholders.
- Añadir `scroll-margin-top` si el header se vuelve fijo.
