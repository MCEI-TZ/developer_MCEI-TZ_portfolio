# AGENTS.md

Instrucciones para agentes de IA que trabajan en este repositorio.
Léelo antes de tocar cualquier archivo.

## 1. Contexto del proyecto

- Portafolio profesional de backend, MCEI-TZ.
- Stack: Nuxt 4, Vue 3, TypeScript, Tailwind 4, Nuxt UI 4, pnpm 11, ESLint.
- Fases previstas: 0 (cerrada), 1 arquitectura y diseño, 2 interfaz, 3 contenido, 4 funcionalidades, 5 calidad, 6 despliegue.
- Estado y decisiones: `docs/PROGRESS.md`.
- Registro de cambios hechos por agentes: sección 9 de este archivo.

## 2. Principios

1. Simplicidad antes que sobreingeniería. No añadir dependencias, bases de datos, CMS, autenticación ni IA sin aprobación explícita.
2. Cada dependencia nueva necesita una justificación breve y una fase de introducción.
3. El contenido profesional vive en `content/` (Fase 3), no en componentes.
4. No inventar datos profesionales: experiencia, fechas, certificaciones o tecnologías solo si el usuario las proporciona.
5. Accesibilidad y rendimiento son requisitos, no extras.
6. Cambios pequeños, verificables y en una sola intención por commit.
7. **Siempre preguntar antes de implementar.** Antes de ejecutar cualquier petición, hacer la mayor cantidad de preguntas útiles para refinar el resultado: paleta, tipografía, estructura, componentes, contenido, interacción y detalles visuales. No asumir preferencias del usuario ni resolverlas por defecto sin confirmar.

## 3. Reglas de trabajo

### Antes de empezar
- Revisar `git status` y la rama actual.
- No trabajar directamente en `main`.
- Leer `docs/PROGRESS.md` para saber la fase activa.
- Si la tarea implica una decisión de producto o arquitectura no cerrada, preguntar antes de implementar.

### Durante el trabajo
- Usar pnpm. No usar npm ni yarn.
- No modificar `LICENSE` ni el historial de Git.
- No crear archivos fuera de la estructura acordada sin justificarlo.
- No commitear secretos, `.env`, `.output`, `.nuxt`, `node_modules` ni artefactos de herramientas locales.
- **Cada feature o mejora nueva requiere sus pruebas correspondientes** (unitarias y/o de integración con Vitest, además de la verificación manual con Playwright/ navegador). Sin pruebas no se da por hecha.
- **Consola del navegador:** los **errores** son bloqueantes y se corrigen siempre antes de cerrar una tarea. Los **warnings** deben revisarse y resolverse cuando sea posible; si se decide dejar alguno, se anota el motivo en el registro de errores de la sección 10.
- **Sin confirmación del usuario no se commitea.** Flujo obligatorio: implementar → probar (lint, typecheck, build, tests) → presentar el resultado al usuario → esperar su OK → recién entonces commit. Solo se exceptúa lo que el usuario pida commitear de inmediato.

### Antes de cerrar una tarea
Ejecutar, como mínimo:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Las pruebas con Vitest forman parte del flujo desde el 2026-12-04 (adelantadas desde Fase 5 por decisión del propietario). Playwright E2E sigue siendo Fase 5.

## 4. Git

### Ramas
- Formato: `<tipo>/<descripcion-corta>`, en minúsculas y con guiones.
- Tipos: `build`, `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`.
- Ejemplos: `build/initialize`, `docs/agents-and-progress`, `feat/home-hero`.

### Commits: Conventional Commits
- Formato: `<tipo>(<ámbito>): <descripción en imperativo>`.
- Idioma: inglés, en minúsculas tras los dos puntos, sin punto final, máximo 72 caracteres en el título.
- Ámbitos sugeridos: `nuxt`, `ui`, `theme`, `layout`, `content`, `docs`, `ci`, `deps`.
- Un commit por intención. No mezclar refactor con funcionalidad.
- Cuerpo opcional para explicar el *por qué*.
- Pie `Refs #N` o `Closes #N` cuando aplique.

Ejemplos:

```text
build(nuxt): scaffold Nuxt 4 foundation
feat(layout): add skip link and header
docs(agents): add repository instructions
ci: run lint, typecheck and build on pull requests
```

### Pull requests
- Base: `main`. Un PR por rama.
- Título con el mismo formato que los commits.
- Cuerpo con: resumen, cambios, verificación ejecutada, riesgos y referencia al issue.
- No hacer merge sin aprobación explícita del usuario.
- No hacer `git push --force` ni reescribir `main`.
- Usar squash merge y borrar la rama tras el merge, salvo que el usuario indique otra cosa.

## 5. GitHub: issues

Repositorio: `MCEI-TZ/developer_MCEI-TZ_portfolio`.

### Reglas obligatorias
- **Asignatario:** siempre `MCEI-TZ` mientras el proyecto sea individual.
- **Labels:** al menos un tipo y una fase. Ver sección 5.1.
- **Milestone:** una por fase (`Phase 0` … `Phase 6`) cuando se creen.
- **Título:** `Phase N: <tema>` para hitos de fase, o `<tipo>: <descripción>` para tareas.
- **Cuerpo:** objetivo, alcance, criterios de aceptación, fuera de alcance y referencias.

### 5.1 Labels

Labels existentes en el repositorio: `accessibility`, `bug`, `documentation`, `duplicate`, `enhancement`, `good first issue`, `help wanted`, `invalid`, `question`, `wontfix`.

Labels adicionales creados el 2026-11-28:

| Grupo | Labels |
|---|---|
| Fase | `phase:0` … `phase:6` |
| Área | `area:ui`, `area:content`, `area:seo`, `area:ci`, `area:docs`, `area:deps` |
| Prioridad | `priority:high`, `priority:medium`, `priority:low` |

Milestones creados: `Phase 0` … `Phase 6`.

### 5.2 Comandos de referencia

```bash
gh issue create --title "..." --body-file <archivo> --assignee MCEI-TZ --label "enhancement,phase:1"
gh pr create --base main --head <rama> --title "..." --body-file <archivo>
gh pr checks <número> --watch
```

Nota: al crear un issue, el agente debe pasar `--assignee MCEI-TZ` y al menos un label. Si el label no existe, preguntar antes de crearlo.

## 6. Skills y herramientas

Skills instaladas a nivel de proyecto en `.agents/skills/` y registradas en `skills-lock.json` (versionadas):

| Skill | Fuente | Uso |
|---|---|---|
| `conventional-commits` | `patricio0312rev/skills` | Formato de commits |
| `github-issues` | `github/awesome-copilot` | Creación y gestión de issues, labels y milestones |
| `nuxt` | `onmax/nuxt-skills` | Convenciones de Nuxt 4 |
| `nuxt-ui` | `onmax/nuxt-skills` | Componentes y tema de Nuxt UI 4 |
| `tailwind-4-docs` | `lombiq/tailwind-agent-skills` | Tailwind 4 CSS-first |
| `vue-best-practices` | `vuejs-ai/skills` | Composition API y patrones Vue 3 |
| `frontend-design` | `anthropics/skills` | Dirección visual, evitar aspecto de plantilla |
| `accessibility` | `addyosmani/web-quality-skills` | Auditoría WCAG 2.2 |
| `find-skills` | `vercel-labs/skills` | Búsqueda de nuevas skills |

Notas de instalación:
- `gh-cli` (`github/awesome-copilot`) **no** se instaló: el CLI pide selección interactiva. `gh` ya está instalado y autenticado.
- `tailwind-4-docs` incluye `scripts/sync_tailwind_docs.py`: clona la documentación de Tailwind y reemplaza su propio directorio de docs. No se ejecuta automáticamente; no correrlo sin revisar.
- `webapp-testing` y `playwright-best-practices` se eliminaron el 2026-11-29. No son necesarias para diseño; reevaluar en Fase 5.

Pendientes para fases posteriores (no instalar antes de su fase):
- `nuxt-content` y `nuxt-seo` → Fases 3 y 5.
- `vue-testing-best-practices` y `playwright-best-practices` → Fase 5.

Criterios de selección: fuente oficial o muy instalada, actualizada, scripts revisados antes de versionar, y sin solapamiento con otra skill.

Herramientas MCP configuradas:
- `nuxt` (`https://nuxt.com/mcp`, global): conectado. Usarlo antes que la búsqueda web para cualquier API de Nuxt.
- `context7` (`https://mcp.context7.com/mcp/oauth`, global): conectado. Usarlo para librerías fuera de nuxt.com, como `@nuxtjs/i18n`, Tailwind, Zod, Vitest y Playwright.
- `playwright` (`@playwright/mcp@0.0.86`, proyecto): conectado. Usarlo en diseño y UI para snapshots, screenshots, viewport y consola. Nota: su disponibilidad ha variado entre sesiones; si no está, verificar visualmente con `pnpm dev` y pedir confirmación al usuario.

Pendientes por fase: Vercel MCP en Fase 6. Ver `docs/PROGRESS.md`.

### Composición de herramientas del proyecto (referencia rápida)

| Capa | Herramienta | Uso actual |
|---|---|---|
| Framework | Nuxt 4 + Vue 3 + TypeScript | SSR/SSG híbrido |
| UI | Nuxt UI 4 + Tailwind 4 (CSS-first, tokens en `main.css`) | Componentes y tema Matrix/Mint |
| i18n | `@nuxtjs/i18n` 10.x | EN/ES con slugs traducidos |
| Fuentes | `@nuxt/fonts` + archivos en `public/fonts/` | Geist, Audiowide, VT323 self-hosted |
| Iconos | `@iconify-json/lucide` + `@iconify-json/simple-icons` | UI y logos tech, empaquetados locales |
| Testing unitario/integración | Vitest + `@nuxt/test-utils` (`mountSuspended`) | Tests en `tests/` desde el 2026-12-04 |
| Testing visual/E2E | Playwright MCP (manual); Playwright Test | Manual ahora, E2E en Fase 5 |
| Lint/format | ESLint (`@nuxt/eslint`) + `pnpm lint` | En cada cambio |
| CI | GitHub Actions: install, lint, typecheck, build (+ test) | En cada PR |
| Docs | `docs/PROGRESS.md`, `docs/architecture/`, `docs/adr/` | Fuente de verdad |

## 7. Qué NO hacer sin preguntar

- Hacer `git push` o crear PRs/issues en GitHub.
- Hacer merge de PR.
- Crear labels o milestones.
- Instalar dependencias nuevas.
- Instalar skills o configurar MCPs.
- Borrar ramas, archivos o commits.
- Cambiar decisiones cerradas en `docs/PROGRESS.md`.

## 8. Formato de documentación

- Documentos en español, salvo texto que va al código o a GitHub en inglés.
- Código, nombres de archivos y comandos sin traducir.
- Actualizar `docs/PROGRESS.md` al cerrar cada tarea o fase.

## 9. Registro de cambios de agentes

Cada cambio relevante se anota aquí con fecha, rama, commit y resumen.

| Fecha | Rama | Cambio | Commit / PR |
|---|---|---|---|
| 2026-11-28 | `build/initialize` | Scaffold Nuxt 4, tema, lint, CI, README, `docs/PROGRESS.md` | `05e36c3`, `5fc0f90`, `20cf5e1` → PR #2 (merge `1a4107c`) |
| 2026-11-28 | `build/initialize` | Issue de Fase 0 | Issue #1 |
| 2026-11-28 | `docs/agents-and-progress` | Creación de `AGENTS.md` y actualización de `docs/PROGRESS.md` | `b4c2cfd`, `699bc14` |
| 2026-11-28 | `docs/agents-and-progress` | Instalación de 9 skills a nivel de proyecto (sin `gh-cli`) | `3f1a039` |
| 2026-11-28 | `docs/agents-and-progress` | Decisiones de Fase 1 en `docs/PROGRESS.md` y estado de GitHub | `decafc1` |
| 2026-11-28 | GitHub | Creación de labels `phase:0`–`phase:6`, `area:*`, `priority:*` y milestones `Phase 0`–`Phase 6` | Sin commit |
| 2026-11-28 | GitHub | Issue #1 sin milestone ni label `phase:0` (el token daba 403 al editar) | Resuelto: milestone `Phase 0` y label `phase:0` añadidos |
| 2026-11-29 | `main` | Merge del PR #3 (docs de agentes y skills) | `4cbbc15` |
| 2026-11-29 | GitHub | Borrada la rama `docs/agents-and-progress` (contenido idéntico a `main`) | Sin commit |
| 2026-11-29 | GitHub | Issue de Fase 1 con milestone, labels y asignado | Issue #4 |
| 2026-11-29 | `feat/phase-1-architecture` | Rama creada desde `main` para Fase 1 | `c872d44` |
| 2026-11-29 | `feat/phase-1-architecture` | Rutas (1.2) y modelo de contenido (1.3) | `ce93ff7` |
| 2026-11-29 | `feat/phase-1-architecture` | `@nuxtjs/i18n` 10.7.0, ADR 0001 | `0ccbca3` |
| 2026-11-29 | Global OpenCode | MCPs `nuxt` (conectado) y `context7` (OAuth pendiente) | Sin commit |
| 2026-11-29 | `feat/phase-1-architecture` | Tokens en capas (1.4) y documentación de diseño | `800da87` |
| 2026-11-29 | `feat/phase-1-architecture` | Tipografía, shell, inventario de componentes, wireframe de home, baseline de accesibilidad y ADRs 1.5–1.10 | `f633dc9` |
| 2026-11-29 | `main` | Merge del PR #6 (corrección del switcher de idioma) | `a09e466` |
| 2026-11-29 | `fix/i18n-locale-switcher` | Limpieza de skills y ajuste de MCP Playwright | `19fc8ca` |
| 2026-11-29 | GitHub | Issue de Fase 2 con milestone, labels y asignado | Issue #7 |
| 2026-11-29 | `feat/phase-2-design` | Rama creada desde `fix/i18n-locale-switcher` | Sin commit todavía |
| 2026-12-01 | `feat/phase-2-design` | Paleta Matrix dark + Mint light (2.1) | `4eeb841` |
| 2026-12-01 | `feat/phase-2-design` | Fix: paleta no emitida por tree-shaking de Tailwind (`@theme static`) | `b5798c6` |
| 2026-12-01 | `feat/phase-2-design` | Tipografía final Geist/Audiowide/VT323 (2.2) | `929ead7` |
| 2026-12-01 | `feat/phase-2-design` | Favicon + avatar pixel integrados (2.3) | `b8c8578` |
| 2026-12-01 | `feat/phase-2-design` | Shell: nav 6 ítems + drawer `> menu` + footer informativo (2.4) | `1958e93` |
| 2026-12-01 | `feat/phase-2-design` | Hero terminal estilo Warp con typewriter y avatars por tema (2.5) | `627d641` |
| 2026-12-02 | `feat/phase-2-design` | CV generado en cliente (jsPDF), página `/cv` eliminada | `9a3bcda` |
| 2026-12-02 | `feat/phase-2-design` | Refinamiento shell (hovers verdes, iconos, speed dial con anillo) y avatars webp | `69e85d2` |
| 2026-12-03 | `feat/phase-2-design` | jsPDF retirado (revisión de seguridad pendiente), botón CV con toast "próximamente", menú de idiomas con banderas | `a8856a8` |
| 2026-12-04 | `feat/phase-2-design` | Vitest + `@nuxt/test-utils` en el flujo (regla de confirmación antes de commit en este archivo) | `c3a85e2` |
| 2026-12-04 | `feat/phase-2-design` | Secciones 2.6 finales (experiencia/logros log, skills VT323, sin contacto en home) + selector idiomas móvil | `223791d` |
| 2026-12-06 | `feat/phase-2-design` | Estados interactivos 2.7 (presión, lift, barra progreso, reveal, toast VT323, transiciones) + splash terminal | `a3d5083` |
| 2026-12-08 | `feat/phase-2-design` | Responsive 2.8 (avatar móvil, footer 2 columnas, nav compacta, touch) | `57152c8` |
| 2026-12-09 | `feat/phase-2-design` | Accesibilidad 2.9 (foco dashed uniforme, contraste AA con script, teclado) | `06be42c` |
| 2026-12-09 | `feat/phase-2-design` | SEO 2.10 (og:image 1200×630 + Open Graph) y documentación de Fase 2 al día | Sin commit todavía |

### Observaciones de estado
- El issue #1 conserva sus labels originales (`enhancement`, `good first issue`), a los que se añadió `phase:0`.
- El token de GitHub ya permite crear y editar issues, labels y milestones. Confirmado el 2026-11-29.

## 10. Registro de errores encontrados y soluciones

Referencia histórica de bugs reales (no falsas alarmas) y cómo se resolvieron, para no repetir investigaciones:

| Fecha | Error | Causa | Solución |
|---|---|---|---|
| 2026-12-01 | `--ui-primary` sin color desde Fase 1 (foco y botones primarios nunca fueron verdes de verdad) | Tailwind 4 tree-shakea variables de `@theme` no usadas por utilities; `--ui-color-brand-*` nunca se emitía y la referencia quedaba rota | Paleta en `@theme static` y referencias directas a `--color-brand-*` (commit `b5798c6`) |
| 2026-12-01 | Outline del foco invisible en el skip link | Capas de Tailwind: `outline-style:none` de utilities anulaba el outline de `base` | Regla `:focus-visible` en `@layer components` + utilidades explícitas `focus-visible:outline-solid` |
| 2026-12-01 | Favicon reemplazado "no se refleja" | `public/` se copia a `.output` solo al rebuild + caché agresiva del navegador | Rebuild y recarga forzada; verificar hash servido vs archivo |
| 2026-12-02 | `[ERR_PNPM_IGNORED_BUILDS] core-js` tras instalar jsPDF | pnpm exige decisión explícita por script de postinstalación | `core-js: false` en `allowBuilds` (jsPDF se retiró después) |
| 2026-12-02 | Speed dial "no vuelve arriba" en test | `window.scrollTo({ behavior: 'auto' })` hereda el `scroll-behavior: smooth` del CSS (`auto` = valor CSS) | En tests usar `behavior: 'instant'`; el componente estaba correcto |
| 2026-12-06 | Error 500 en dev: "Tags with side effect (`<script>` and `<style>`) are ignored in client component templates" | `<noscript><style>` dentro del template de Vue: el compilador de cliente ignora etiquetas de efecto secundario y la divergencia con el SSR rompía la hidratación | Mover el fallback a `app.head.noscript` en `nuxt.config.ts` |
| 2026-11-29 | Logs `VUE_ROUTER_R0004 ... /_nuxt/` en consola | Sesión vieja de `pnpm dev`, no defecto del código | Ignorar/matar procesos antiguos |
