# Portfolio — Progress & Milestones

> Memoria de trabajo del proyecto. Actualizar al cerrar cada tarea.
> Última actualización: 2026-11-28

## Estado actual

- **Fase:** 0 — Preparación del entorno (cerrada localmente)
- **Rama:** `build/initialize`
- **Base:** `main` (solo `LICENSE` + `.git`)
- **Objetivo inmediato:** revisar el primer commit y abrir PR; después iniciar Fase 1.
- **Última verificación local:** dev, lint, typecheck, build y preview correctos (2026-11-28).

## Decisiones cerradas

| Tema | Decisión |
|---|---|
| Idioma | Bilingüe EN/ES. **Tentativo:** inglés por defecto (`/`), español en `/es`. Confirmar en Fase 1.1. |
| Tema | Claro y oscuro disponibles. Preferencia inicial `system`, fallback `dark`. |
| IA | **No** se implementa por ahora. Solo se deja la arquitectura preparada. |
| Contenido | Nuxt Content v3 + Zod en Fase 3. Sin base de datos. |
| Render | Híbrido: prerender de páginas públicas + Nitro para futuros endpoints. |
| Rama de trabajo | `build/initialize` para Fase 0. |
| Node | 24 (`.nvmrc`), `engines >=22.12.0`. |
| Gestor | pnpm 11.23.0 fijado con `packageManager`. |
| Estilos | Tailwind 4 CSS-first + tokens Nuxt UI en `app/assets/css/main.css`. |
| Iconos | `@iconify-json/lucide` local; sin descargas en runtime. |

## Fase 0 — Preparación del entorno

- [x] 0.1 Verificar entorno local
- [x] 0.2 Crear rama `build/initialize`
- [x] 0.3 Scaffold Nuxt 4 (directorio temporal, preservando `.git` y `LICENSE`)
- [x] 0.4 Fijar `packageManager`, `engines`, `.nvmrc` y scripts
- [x] 0.5 Instalar `@nuxt/ui`, `tailwindcss`, `@nuxt/eslint`, ESLint y TypeScript
- [x] 0.6 Configurar `main.css`, `app.config.ts` y tema claro/oscuro
- [x] 0.7 Configurar `allowBuilds` de pnpm si hay dependencias nativas
- [x] 0.8 Higiene del repo: `.gitignore`, `.editorconfig`, `.env.example`, README
- [x] 0.9 CI de GitHub Actions: install, lint, typecheck, build
- [x] 0.10 Verificar `pnpm dev`, `pnpm build` y `pnpm preview`; commit creado

**Criterio de cierre:** build limpio, CI verde, sin contenido profesional ni UI final.

### Notas de Fase 0

- `pnpm-workspace.yaml` incluye `allowBuilds` para `esbuild` y `vue-demi`.
- `@iconify-json/lucide` se añadió para empaquetar iconos localmente; evita el timeout de Iconify en preview.
- `@nuxt/fonts` descarga Geist, Instrument Serif y JetBrains Mono en build y las sirve desde el bundle.
- La home es un placeholder deliberado; no hay contenido profesional ni diseño final.
- `pnpm dev` y `pnpm preview` se verificaron en los puertos 3200 y 3100; ambos servidores se detuvieron después del smoke test.
- El CI aún no se ha ejecutado en GitHub porque la rama no se ha publicado.

## Fases siguientes (resumen)

- [ ] **Fase 1 — Arquitectura y diseño:** rutas, modelo de contenido, tokens, tipografía, shell, prototipo de home, ADRs.
- [ ] **Fase 2 — Interfaz:** layout, header, hero, proyectos, experiencia, skills, formación, contacto, responsive, motion, a11y, performance.
- [ ] **Fase 3 — Contenido:** Content + Zod, colecciones, schemas, contenido real, páginas de detalle, validación, JSON export.
- [ ] **Fase 4 — Funcionalidades:** búsqueda, filtros, i18n, CV imprimible + JSON Resume, contacto, IA (solo si se aprueba).
- [ ] **Fase 5 — Calidad:** Vitest, Playwright, axe, SEO, performance, seguridad, cross-browser.
- [ ] **Fase 6 — Despliegue:** Vercel, dominio, CI final, Search Console, monitorización, mantenimiento.

## Entorno verificado

| Herramienta | Versión |
|---|---|
| Node.js | 24.19.0 |
| pnpm | 11.23.0 |
| Git | 2.56.1 |
| OpenCode | 2.4.2 |
| GitHub CLI | 2.106.0 (sin autenticar) |
| Vercel CLI | no instalada |

## Comandos previstos

```bash
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm typecheck
```

## Registro de hitos

- [x] **Hito 0:** entorno reproducible, scaffold, tema base, CI y build local.
- [ ] **Hito 1:** arquitectura, rutas, modelo de contenido, tokens y prototipo de home aprobados.
- [ ] **Hito 2:** interfaz completa responsive, accesible y rápida.
- [ ] **Hito 3:** contenido real validado y export JSON versionado.
- [ ] **Hito 4:** búsqueda, filtros, i18n y CV (IA fuera de alcance por ahora).
- [ ] **Hito 5:** tests, accesibilidad, SEO, rendimiento y seguridad verificados.
- [ ] **Hito 6:** producción en Vercel, dominio, analítica y mantenimiento.

## Próximo paso

1. Publicar `build/initialize` y abrir PR para que corra CI.
2. Revisar el preview de Vercel cuando exista proyecto conectado.
3. Iniciar Fase 1 con las decisiones de idioma, rutas y modelo de contenido.

Si se interrumpe la sesión, retomar desde la primera casilla sin marcar.
