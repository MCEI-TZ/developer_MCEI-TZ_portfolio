# Tokens de diseño

> Tarea 1.4 de Fase 1, actualizada en Fase 2 (dirección terminal retro, 2026-12). Implementación en `app/assets/css/main.css` y `app/app.config.ts`.

## Capas

Los tokens se organizan en tres capas. Cada capa solo depende de la anterior.

| Capa | Dónde | Qué contiene | Cambia con |
|---|---|---|---|
| 1. Primitivos | `@theme` en `main.css` | Tipografía, paleta `brand`, movimiento | Rediseño de marca |
| 2. Semánticos | `:root` y `.dark` en `main.css` | Fondos, textos, bordes y color primario | Tema Matrix (dark) o Mint (light) |
| 3. Componentes | Nuxt UI (`app.config.ts`) y clases de Tailwind | Estilos concretos de botones, tarjetas, etc. | Pantallas |

La regla es simple: los componentes usan tokens semánticos, nunca valores fijos.

**Nota crítica (bug resuelto `b5798c6`):** Tailwind 4 tree-shakea las variables de `@theme` no usadas por utilities, así que la paleta debe ir en un bloque `@theme static` y los tokens semánticos referencian `--color-brand-*` directamente. Sin esto, `--ui-primary` queda roto.

## Paleta

La escala primaria gira alrededor del **verde Matrix `#50d890`** (brand-500). El color secundario es el azul `#4f98ca`; el neutro es la paleta de superficie propia (ya no `sky`/`slate`).

| Shade | Hex |
|---|---|
| 50 | `#eafff4` |
| 100 | `#cdfae4` |
| 200 | `#a3f3cf` |
| 300 | `#77edba` |
| 400 | `#6fe0a4` |
| 500 | `#50d890` (verde Matrix) |
| 600 | `#36c57b` |
| 700 | `#25a965` |
| 800 | `#1d8a53` |
| 900 | `#14663c` (primario en light) |
| 950 | `#0b4227` |

### Tema oscuro — Matrix (default)

| Token | Valor | Uso |
|---|---|---|
| `--ui-bg` | `#0b0f0c` | Fondo de página, casi negro con matiz verde |
| `--ui-bg-elevated` | `#272727` | Superficies (ventanas, tarjetas) |
| `--ui-primary` | brand-500 `#50d890` | Titulares, acentos, foco |
| `--ui-secondary` | `#4f98ca` | Prompts, azul frío |
| `--ui-text` | `#effffb` | Cuerpo de texto |
| `--ui-text-muted` | `#b7c9c0` | Texto secundario (gris verdoso) |
| `--ui-border-accented` | `#5f6d65` | Bordes interactivos (AA 3.55:1) |

### Tema claro — Mint

| Token | Valor | Uso |
|---|---|---|
| `--ui-bg` | `#f4fbf8` | Fondo blanco frío con matiz menta |
| `--ui-primary` | brand-900 `#14663c` | Titulares (AA 6.68:1) |
| `--ui-secondary` | `#2f6f9f` | Enlaces fríos (AA 5.13:1) |
| `--ui-text` | `#1d2a24` | Cuerpo |
| `--ui-border-accented` | `#78948a` | Bordes interactivos (AA 3.12:1) |

Contraste verificado con `scripts/check-contrast.mjs` (2.9): **todas las combinaciones cumplen WCAG 2.2 AA** (texto ≥4.5:1, UI ≥3:1). El color `--ui-primary` en light es brand-900; los titulares verdes existen en ambos temas.

## Tipografía

| Token | Familia | Uso |
|---|---|---|
| `--font-sans` | Geist | Texto general |
| `--font-display` | Audiowide | Titulares, logo |
| `--font-pixel` | VT323 | Prompts, etiquetas técnicas, fechas, cursor |

Máximo 3 familias. Ver `typography-and-icons.md`.

## Movimiento

| Token | Valor | Clase Tailwind |
|---|---|---|
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `ease-standard` |
| `--duration-fast` | `150ms` | `duration-fast` |
| `--duration-base` | `250ms` | `duration-base` |
| `--duration-slow` | `400ms` | `duration-slow` |

Reglas:
- Las transiciones usan CSS por defecto.
- `prefers-reduced-motion: reduce` anula todas las animaciones (typewriter instantáneo, cursor estático, splash inmediato, saltos de scroll directos).
- Nada se anima por encima del contenido principal (LCP). La barra del splash anima `transform` (GPU), nunca `left`.

## Foco visible (2.9)

`:focus-visible` global: **outline 2px dashed en `--ui-primary`**, declarado fuera de las capas CSS para ganar a las reglas de Nuxt UI/Tailwind. Uniforme en toda la app.

## Radios, contenedor y espaciado

| Token | Valor | Uso |
|---|---|---|
| `--ui-radius` | `0.375rem` | Radio base de componentes |
| `--ui-container` | `80rem` | Ancho máximo del contenido |

El espaciado usa la escala de Tailwind (múltiplos de 4 px).

## Temas estacionales

**Rechazados (2026-12-03).** La arquitectura por capas seguiría permitiéndolos, pero solo existen los dos temas Matrix/Mint. No está previsto añadir más paletas.
