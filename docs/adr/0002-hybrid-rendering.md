# ADR 0002: Render híbrido con prerender y Nitro

- **Estado:** aceptada
- **Fecha:** 2026-11-29
- **Fase:** 1

## Contexto

El portafolio necesita SEO, buen rendimiento y capacidad de crecer hacia endpoints de servidor, sin convertir el proyecto en una aplicación dinámica innecesaria.

## Decisión

Usar render híbrido:

- Las páginas públicas se prerenderizan en build.
- Nitro se mantiene disponible para rutas de servidor futuras.
- No se usa una base de datos.
- No se usa autenticación.

## Consecuencias

- El HTML público es estático y rápido.
- Las rutas de servidor solo se añaden cuando exista un caso de uso.
- El despliegue en Vercel es directo.
- Añadir un endpoint futuro no obliga a reescribir la arquitectura.

## Alternativas descartadas

- **SSR completo:** más complejidad sin beneficio para contenido mayormente estático.
- **`nuxt generate` como única estrategia:** eliminaría Nitro y complicaría añadir endpoints después.
- **SPA pura:** peor SEO y peor primera carga.

## Verificación

- `pnpm build` genera el cliente y el servidor.
- `pnpm preview` sirve la aplicación.
