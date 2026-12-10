# Baseline de accesibilidad

> Tarea 1.9 de Fase 1, verificada de nuevo al cierre de Fase 2 (2026-12). Objetivo: WCAG 2.2 AA.

## Requisitos

| Área | Requisito | Estado Fase 2 |
|---|---|---|
| Idioma | `<html lang>` según la ruta (`en` / `es`) | ✅ |
| Landmarks | `header`, `main`, `footer`, `nav` | ✅ |
| Skip link | Primer elemento enfocable | ✅ |
| Encabezados | Un `h1` por página y jerarquía sin saltos | ✅ (h1 con texto completo en `sr-only` pese al typewriter) |
| Teclado | Toda la interfaz operable con teclado | ✅ Flujo medido: skip → header → nav → hero → tarjetas → footer; Enter abre drawer, Esc cierra |
| Foco | Uniforme: outline 2px dashed en `--ui-primary`, fuera de capas CSS | ✅ |
| Contraste | Texto ≥ 4.5:1, UI ≥ 3:1 | ✅ Verificado con `scripts/check-contrast.mjs` en ambos temas |
| Objetivos | Área interactiva ≥ 24×24 px | ✅ (botón idiomas móvil 44×36) |
| Movimiento | `prefers-reduced-motion` desactiva animaciones | ✅ (typewriter, cursor, splash, reveal, scroll) |
| Idioma de enlaces | `hreflang` en ambas direcciones | ✅ (i18n) |
| Overlays | El drawer gestiona foco y cierre con teclado | ✅ verificado con Enter/Esc |

## Verificación de contraste (2.9)

Con `scripts/check-contrast.mjs` (reutilizable, candidato a CI):

- **Dark (Matrix):** texto 18.72:1 · muted 11.15:1 · primary 10.63:1 · secondary 6.14:1 · borde interactivo 3.55:1.
- **Light (Mint):** texto 14.20:1 · muted 6.94:1 · primary 6.68:1 · secondary 5.13:1 · borde interactivo 3.12:1.
- Ajustes aplicados: `--ui-border-accented` dark `#414744→#5f6d65`, light `#c4d8cd→#78948a`.

## Notas de implementación

- Tailwind transiciona `outline-color` en enlaces (150ms): el anillo hace fade al enfocar; midiendo en tests, esperar la transición.
- Banderas emoji como icono de idioma: en Windows se ven como "US/MX"; el texto siempre acompaña.
- El splash cubre la primera carga pero desaparece con reduced-motion y sin JS (`noscript`).

## Verificación

- Fase 2: recorrido de teclado completo + contraste programático + reduced-motion (hecho).
- Fase 5: axe-core, Lighthouse y pruebas E2E.

## Fuera de alcance

- Certificación formal de accesibilidad.
- Soporte de lectores de pantalla específico antes de Fase 5.
