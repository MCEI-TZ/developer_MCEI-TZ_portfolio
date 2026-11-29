# ADR 0004: Sistema de diseño con Nuxt UI y Tailwind 4

- **Estado:** aceptada
- **Fecha:** 2026-11-29
- **Fase:** 1

## Contexto

El sitio necesita componentes accesibles, un tema claro y oscuro, y un mantenimiento simple sin construir una librería propia desde cero.

## Decisión

- Usar **Nuxt UI 4** como base de componentes.
- Usar **Tailwind 4** en modo CSS-first.
- Definir los tokens en capas:
  - Primitivos: tipografía, colores de marca y movimiento.
  - Semánticos: fondos, textos, bordes y color primario.
  - Componentes: clases utilitarias y configuración de Nuxt UI.
- Paleta por defecto: `emerald`, `sky` y `slate`.
- Tipografía: Geist, Instrument Serif y JetBrains Mono.
- Iconos: Lucide.

## Consecuencias

- Los componentes heredan accesibilidad y tema sin escribir CSS duplicado.
- Cambiar la paleta futura solo afecta la capa de primitivos y semánticos.
- Los temas estacionales se pueden añadir como variantes de token sin rediseñar componentes.
- El diseño evita el patrón genérico de tarjetas redondeadas y degradados.

## Alternativas descartadas

- **CSS propio desde cero:** más costoso y menos accesible.
- **Otra librería de UI:** no aporta ventaja sobre Nuxt UI en este stack.
- **Icon fonts:** peores para rendimiento y accesibilidad.

## Verificación

- `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan.
