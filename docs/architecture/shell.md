# Shell del sitio

> Tarea 1.6 de Fase 1 (issue #4). Implementación en `app/layouts/default.vue` y `app/components/layout/`.

## Estructura

```text
┌─────────────────────────────────────────────────────┐
│ Skip link (solo teclado)                             │
├─────────────────────────────────────────────────────┤
│ Toolbar                                              │
│ [Menú]          MCEI·TZ          [EN/ES] [Tema]      │
├─────────────────────────────────────────────────────┤
│ Nav escritorio (solo lg+)                           │
│ Projects · Experience · Stack · Contact              │
├─────────────────────────────────────────────────────┤
│ main#main-content                                    │
├─────────────────────────────────────────────────────┤
│ Footer                                               │
│ © 2026 MCEI-TZ · GitHub                             │
└─────────────────────────────────────────────────────┘
```

## Header

- **Sticky**, con fondo difuminado (`backdrop-blur`) y borde inferior.
- **Menú a la izquierda**: abre un `USlideover` lateral con los ocho enlaces del mapa de rutas.
- **Logo centrado**: usa Audiowide y enlaza a la home del idioma actual.
- **Acciones a la derecha**: selector de idioma en dropdown y selector de tema.
- **Nav reducida en escritorio**: Projects, Experience, Stack y Contact, centrada debajo de la barra superior.

## Selector de idioma

- `UDropdownMenu` alineado a la derecha.
- Muestra el idioma actual con icono `i-lucide-languages`.
- Cada opción usa `SwitchLocalePathLink`, que conserva la ruta actual al cambiar de idioma.
- El idioma activo se marca con `i-lucide-check`.
- El menú usa un slot personalizado para que `SwitchLocalePathLink` gestione la navegación.

## Drawer

- `USlideover` con `side="left"`.
- Los ocho enlaces llevan icono de Lucide y etiqueta traducida.
- Al elegir un enlace, el drawer se cierra.

## Footer

- `UFooter` minimalista.
- Copyright con año actual.
- Enlace a GitHub con `aria-label`.

## Accesibilidad

- El skip link es el primer elemento enfocable.
- `main` tiene `id="main-content"`.
- El header usa `header` y la nav usa `nav`.
- `USlideover` gestiona el foco y el cierre con teclado.
- El idioma del documento lo gestiona `@nuxtjs/i18n`.

## Verificación pendiente

- Comprobar el comportamiento del header sticky en 1024 px.
- Validar el foco dentro del drawer con teclado en Fase 5.
