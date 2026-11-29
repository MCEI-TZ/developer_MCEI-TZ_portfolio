# ADR 0004: Sistema de diseño con Nuxt UI y Tailwind 4

- **Estado:** aceptada
- **Fecha:** 2026-11-29 (refinada)
- **Fase:** 1

## Contexto

El sitio necesita componentes accesibles, un tema claro y oscuro, y un mantenimiento simple sin construir una librería propia desde cero. El propietario pidió una identidad más tecnológica y menos genérica que la paleta por defecto.

## Decisión

- Usar **Nuxt UI 4** como base de componentes.
- Usar **Tailwind 4** en modo CSS-first.
- Definir los tokens en capas:
  - Primitivos: tipografía, paleta `brand` y movimiento.
  - Semánticos: fondos, textos, bordes y color primario.
  - Componentes: clases utilitarias y configuración de Nuxt UI.
- Paleta primaria: **verde tecnológico** definida como `brand` (50–950).
  - Claro: `brand-900` (≥ 4.5:1 sobre fondo claro).
  - Oscuro: `brand-400` (≥ 3:1 sobre fondo casi negro).
- Paleta secundaria: `sky`. Neutro: `slate`.
- Tipografía:
  - Geist: cuerpo.
  - Audiowide: titulares y logo.
  - Silkscreen: etiquetas técnicas.
  - JetBrains Mono: metadatos.
- Iconos: Lucide para la interfaz y Simple Icons para logos de tecnología.
- Header sticky tipo toolbar con drawer lateral y nav reducida en escritorio.

## Consecuencias

- Los componentes heredan accesibilidad y tema sin escribir CSS duplicado.
- Cambiar la paleta futura solo afecta la capa de primitivos y semánticos.
- Los temas estacionales se pueden añadir como variantes de token sin rediseñar componentes.
- Todas las fuentes están self-hosteadas; no hay peticiones externas en runtime.
- El diseño evita el patrón genérico de tarjetas iguales y degradados decorativos.

## Alternativas descartadas

- **CSS propio desde cero:** más costoso y menos accesible.
- **Otra librería de UI:** no aporta ventaja sobre Nuxt UI en este stack.
- **Icon fonts:** peores para rendimiento y accesibilidad.
- **Instrument Serif:** sustituida por Silkscreen para una identidad más técnica.

## Verificación

- `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan.
- Las fuentes se sirven desde `/fonts/…` en el HTML generado.
