# Tokens de diseño

> Tarea 1.4 de Fase 1 (issue #4). Implementación en `app/assets/css/main.css` y `app/app.config.ts`.

## Capas

Los tokens se organizan en tres capas. Cada capa solo depende de la anterior.

| Capa | Dónde | Qué contiene | Cambia con |
|---|---|---|---|
| 1. Primitivos | `@theme` en `main.css` | Tipografía, paleta `brand`, movimiento | Rediseño de marca |
| 2. Semánticos | `:root` y `.dark` en `main.css` | Fondos, textos, bordes y color primario | Tema claro u oscuro |
| 3. Componentes | Nuxt UI (`app.config.ts`) y clases de Tailwind | Estilos concretos de botones, tarjetas, etc. | Pantallas |

La regla es simple: los componentes usan tokens semánticos, nunca valores fijos.

## Paleta

La paleta primaria es **verde tecnológico**, definida como `brand` en `@theme` y seleccionada en `app.config.ts`.

| Shade | Hex | Uso |
|---|---|---|
| 50 | `#f0fff4` | Fondo muy tenue |
| 100 | `#e0ffe8` | Hover muy suave |
| 200 | `#c0ffd0` | Badge claro |
| 300 | `#90ffaa` | Acento en modo claro |
| 400 | `#50ff85` | Acento en modo oscuro |
| 500 | `#00ff66` | Color base |
| 600 | `#00e65a` | Acento fuerte |
| 700 | `#00c94f` | Primario en modo claro |
| 800 | `#00a843` | Texto sobre fondo claro |
| 900 | `#007a3d` | Primario en modo claro |
| 950 | `#005523` | Fondo oscuro del color |

| Tema | Primario | Contraste verificado |
|---|---|---|
| Claro | `brand-900` | 5.21:1 sobre fondo claro |
| Oscuro | `brand-400` | 11.49:1 sobre fondo oscuro |

El color secundario sigue siendo `sky` y el neutro `slate`.

## Tipografía

| Token | Familia | Uso |
|---|---|---|
| `--font-sans` | Geist | Texto general |
| `--font-display` | Audiowide | Titulares y logo |
| `--font-pixel` | Silkscreen | Etiquetas técnicas |
| `--font-mono` | JetBrains Mono | Metadatos y código |

Las fuentes están self-hosteadas en `public/fonts/`. Ver `typography-and-icons.md`.

## Movimiento

| Token | Valor | Clase Tailwind |
|---|---|---|
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `ease-standard` |
| `--duration-fast` | `150ms` | `duration-fast` |
| `--duration-base` | `250ms` | `duration-base` |
| `--duration-slow` | `400ms` | `duration-slow` |

Reglas:
- Las transiciones usan CSS por defecto.
- `prefers-reduced-motion: reduce` anula todas las animaciones.
- Nada se anima por encima del contenido principal (LCP).

## Radios, contenedor y espaciado

| Token | Valor | Uso |
|---|---|---|
| `--ui-radius` | `0.375rem` | Radio base de componentes |
| `--ui-container` | `80rem` | Ancho máximo del contenido |

El espaciado usa la escala de Tailwind (múltiplos de 4 px).

## Contraste

- Texto normal: mínimo 4.5:1.
- Texto grande y componentes de interfaz: mínimo 3:1.
- La verificación formal se hace en la tarea 1.9 y en Fase 5.

## Temas estacionales

No se implementan en el MVP. La arquitectura por capas permite añadirlos después sobrescribiendo solo primitivos y semánticos. Cada variante debe pasar la misma verificación de contraste.
