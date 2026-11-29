# Baseline de accesibilidad

> Tarea 1.9 de Fase 1 (issue #4). Objetivo: WCAG 2.2 AA.

## Requisitos

| Área | Requisito |
|---|---|
| Idioma | `<html lang>` según la ruta (`en` / `es`) |
| Landmarks | `header`, `main`, `footer` |
| Skip link | Primer elemento enfocable |
| Encabezados | Un `h1` por página y jerarquía sin saltos |
| Teclado | Toda la interfaz operable con teclado |
| Foco | `outline` visible con contraste ≥ 3:1 |
| Contraste | Texto ≥ 4.5:1, texto grande ≥ 3:1, UI ≥ 3:1 |
| Objetivos | Área interactiva ≥ 24×24 px |
| Movimiento | `prefers-reduced-motion` desactiva animaciones |
| Idioma de enlaces | `hreflang` en ambas direcciones |
| Formularios | Se validan en Fase 4 si se añaden |

## Implementación actual

- `@nuxtjs/i18n` gestiona `lang`, `dir` y `hreflang`.
- El layout expone `main#main-content` y un skip link.
- `UHeader`, `UFooter` y `UNavigationMenu` aportan roles accesibles.
- `main.css` define `prefers-reduced-motion`.
- Los botones con solo icono llevan `aria-label`.

## Verificación

- Fase 1: revisión manual de teclado y jerarquía.
- Fase 5: axe-core, Lighthouse y pruebas E2E.

## Fuera de alcance

- Certificación formal de accesibilidad.
- Soporte de lectores de pantalla específico antes de Fase 5.
