# ADR 0005: Estrategia de testing con Vitest, Playwright y axe

- **Estado:** aceptada
- **Fecha:** 2026-11-29
- **Fase:** 1

## Contexto

El proyecto necesita calidad verificable sin sobredimensionar la suite en las primeras fases.

## Decisión

- **Unitario:** Vitest para utilidades, schemas y mapeos.
- **Componentes:** Vitest con `@nuxt/test-utils`.
- **E2E:** Playwright para rutas críticas.
- **Accesibilidad:** axe-core y revisión manual.
- **CI:** GitHub Actions ejecuta lint, typecheck, build y, a partir de Fase 5, tests.

## Consecuencias

- La calidad se verifica de forma automática.
- Las pruebas crecen cuando el proyecto crece.
- La accesibilidad no depende solo de revisión manual.

## Alternativas descartadas

- **Solo pruebas manuales:** no escala.
- **Jest:** no aporta ventaja sobre Vitest en Nuxt 4.
- **Cypress:** Playwright cubre el mismo alcance con mejor integración actual.

## Verificación

- Fase 5 implementará `vitest.config.ts`, `playwright.config.ts` y las suites.
