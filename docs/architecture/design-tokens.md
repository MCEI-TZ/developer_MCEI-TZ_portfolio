# Tokens de diseño

> Tarea 1.4 de Fase 1 (issue #4). Implementación en `app/assets/css/main.css` y `app/app.config.ts`.

## Capas

Los tokens se organizan en tres capas. Cada capa solo depende de la anterior.

| Capa | Dónde | Qué contiene | Cambia con |
|---|---|---|---|
| 1. Primitivos | `@theme` en `main.css` | Familias tipográficas, colores de marca, curvas y duraciones de movimiento | Rediseño de marca |
| 2. Semánticos | `:root` y `.dark` en `main.css` | Fondos, textos, bordes y color primario según el tema | Tema claro u oscuro |
| 3. Componentes | Nuxt UI (`app.config.ts`) y clases de Tailwind | Estilos concretos de botones, tarjetas, etc. | Pantallas |

La regla es simple: los componentes usan tokens semánticos, nunca valores fijos. Un color directo en un componente se considera un error.

## Paleta por defecto

La paleta de arranque es la que está en `app/app.config.ts`:

| Rol | Color Nuxt UI | Uso |
|---|---|---|
| Primario | `emerald` | Acciones, enlaces, acentos |
| Secundario | `sky` | Acentos secundarios, estados informativos |
| Neutro | `slate` | Fondos, bordes y textos |

Los valores semánticos de `main.css` (`--ui-primary`, `--ui-secondary`, `--ui-bg`, etc.) reproducen esa paleta en `oklch`. Así el tema claro y el oscuro usan los mismos colores de marca.

Las tres propuestas alternativas (A, B y C) quedan documentadas en `docs/PROGRESS.md` y no se aplican por ahora.

## Tipografía

| Token | Familia | Uso |
|---|---|---|
| `--font-sans` | Geist | Texto general |
| `--font-display` | Instrument Serif | Titulares editoriales |
| `--font-mono` | JetBrains Mono | Etiquetas técnicas, metadatos y código |

Las fuentes se cargan con `@nuxt/fonts` y se sirven desde el bundle (ver `nuxt.config.ts`).

## Movimiento

| Token | Valor | Clase Tailwind |
|---|---|---|
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `ease-standard` |
| `--duration-fast` | `150ms` | `duration-fast` |
| `--duration-base` | `250ms` | `duration-base` |
| `--duration-slow` | `400ms` | `duration-slow` |

Reglas:
- Las transiciones usan CSS por defecto. `motion-v` se evalúa en Fase 2 solo para interacciones concretas.
- `prefers-reduced-motion: reduce` anula todas las animaciones (ya implementado en `main.css`).
- Nada se anima por encima del contenido principal (LCP).

## Radios, contenedor y espaciado

| Token | Valor | Uso |
|---|---|---|
| `--ui-radius` | `0.375rem` | Radio base de componentes |
| `--ui-container` | `80rem` | Ancho máximo del contenido |

El espaciado usa la escala de Tailwind (múltiplos de 4 px). No se define una escala propia.

## Contraste

Los valores semánticos se revisan contra WCAG 2.2 AA:
- Texto normal: mínimo 4.5:1.
- Texto grande y componentes de interfaz: mínimo 3:1.

La verificación formal se hace en la tarea 1.9 (baseline de accesibilidad).

## Temas estacionales (futuro)

No se implementan en el MVP. La arquitectura por capas permite añadirlos después: una variante sobrescribe solo las capas 1 y 2 (acentos y fondos), sin tocar componentes. Cada variante debe pasar la misma verificación de contraste.

## Pendiente

- Verificar en la tarea 1.9 que los colores semánticos cumplen contraste en ambos temas.
- Decidir al cerrar la paleta si `app.config.ts` o `main.css` es la única fuente de color. Hoy `main.css` define los valores finales.
