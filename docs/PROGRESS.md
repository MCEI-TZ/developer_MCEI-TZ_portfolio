# Portfolio — Progress & Milestones

> Memoria de trabajo del proyecto. Actualizar al cerrar cada tarea.
> Reglas para agentes: ver `AGENTS.md`.
> Última actualización: 2026-11-29

## Estado actual

- **Fase activa:** 2 — Interfaz completa. **Cerrada el 2026-12-09** a la espera del merge del PR final.
- **Fase 1:** cerrada. PR #5 fusionado en `main` (`eeec998`). Issue #4 cerrado.
- **Fase 0:** cerrada. PR #2 fusionado en `main` (`1a4107c`). Issue #1 con milestone `Phase 0` y labels `phase:0`.
- **Documentación de agentes:** PR #3 fusionado en `main` (`4cbbc15`). Rama borrada.
- **Rama de trabajo:** `feat/phase-2-design`, desde `fix/i18n-locale-switcher` con `main` (`a09e466`) mergeado.
- **PR de i18n:** #6 fusionado en `main` (`a09e466`). Rama `fix/i18n-locale-switcher` borrada.
- **Issue de Fase 2:** #7 (milestone `Phase 2`, asignado a `MCEI-TZ`). Se cierra con el PR final.

## Decisiones cerradas

| Tema | Decisión |
|---|---|
| Idioma y URLs | Bilingüe. **Inglés por defecto** en `/`; español en `/es`. |
| Marca | `MCEI-TZ` en header y SEO. Nombre completo en la sección Sobre mí (Fase 3). |
| Enfoque | Backend general: APIs, bases de datos, servicios y arquitectura. |
| Home | Hero + proyectos destacados + experiencia resumida + stack y skills + formación y certificaciones + logros y publicaciones + contacto al final. |
| Proyectos | Caso de estudio por proyecto (página de detalle). |
| Confidencialidad | Todo el contenido es público. Sin campo NDA por ahora. |
| Contacto | Correo + enlaces (LinkedIn, GitHub). Sin formulario. |
| CV | `/cv` imprimible desde navegador + `/cv.json` en JSON Resume. Sin PDF en servidor. |
| Foto | Sin foto. Se puede añadir más adelante. |
| Blog | No por ahora. Publicaciones solo enlazadas en Logros. |
| Analítica | Ninguna por ahora; se decide en Fase 6. |
| Dominio | Aún no definido; se usa la URL de Vercel mientras tanto. Decidir antes de Fase 5. |
| Tema | Claro y oscuro disponibles. Preferencia inicial `system`, fallback `dark`. |
| IA | **No** se implementa por ahora. Solo se deja la arquitectura preparada. |
| Contenido | Nuxt Content v3 + Zod en Fase 3. Sin base de datos. |
| Render | Híbrido: prerender de páginas públicas + Nitro para futuros endpoints. |
| Node | 24 (`.nvmrc`), `engines >=22.12.0`. |
| Gestor | pnpm 11.23.0 fijado con `packageManager`. |
| Estilos | Tailwind 4 CSS-first + tokens Nuxt UI en `app/assets/css/main.css`. |
| Paleta | **Verde tecnológico** (`brand` 50–950) como primaria; `sky` secundaria; `slate` neutra. |
| Tipografía | Geist (cuerpo), Audiowide (titulares y logo), Silkscreen (etiquetas técnicas), JetBrains Mono (metadatos). |
| Fuentes | **Self-hosted** en `public/fonts/`; sin peticiones externas en runtime. |
| Iconos | Lucide para interfaz y Simple Icons para logos de tecnología. |
| Header | Sticky tipo toolbar: menú izquierda, logo centro, acciones derecha; nav reducida en escritorio. |
| Selector de idioma | Dropdown alineado a la derecha; usa `SwitchLocalePathLink` en un slot personalizado y conserva la ruta actual. |
| Drawer | Lateral izquierdo, con los ocho enlaces del mapa y iconos Lucide. |
| Proyectos | Tarjetas editoriales a dos columnas. |
| Experiencia | Tarjetas apiladas a dos columnas. |
| Skills | Badges con icono + texto, agrupados por categoría. |
| Footer | Minimalista. |
| Motion | Interactiva, con hover sutil y `prefers-reduced-motion`. |
| VT323 | Conservada en el repo para un futuro estilo terminal; no se usa todavía. |
| Flujo Git | Ramas `<tipo>/<descripcion>`, Conventional Commits, PR a `main`, merge solo con aprobación. |
| Issues | Asignado a `MCEI-TZ`, con labels y milestone por fase. |

## Fase 0 — Preparación del entorno (cerrada)

- [x] 0.1 Verificar entorno local
- [x] 0.2 Crear rama `build/initialize`
- [x] 0.3 Scaffold Nuxt 4 (directorio temporal, preservando `.git` y `LICENSE`)
- [x] 0.4 Fijar `packageManager`, `engines`, `.nvmrc` y scripts
- [x] 0.5 Instalar `@nuxt/ui`, `tailwindcss`, `@nuxt/eslint`, ESLint y TypeScript
- [x] 0.6 Configurar `main.css`, `app.config.ts` y tema claro/oscuro
- [x] 0.7 Configurar `allowBuilds` de pnpm si hay dependencias nativas
- [x] 0.8 Higiene del repo: `.gitignore`, `.editorconfig`, `.env.example`, README
- [x] 0.9 CI de GitHub Actions: install, lint, typecheck, build
- [x] 0.10 Verificar `pnpm dev`, `pnpm build`, `pnpm preview`; PR #2 mergeado
- [x] 0.11 CI verde en GitHub Actions (run `46201488486`)

**Criterio de cierre cumplido:** build limpio, CI verde, sin contenido profesional ni UI final.

### Notas de Fase 0

- `pnpm-workspace.yaml` incluye `allowBuilds` para `esbuild` y `vue-demi`.
- `@iconify-json/lucide` se añadió para empaquetar iconos localmente; evita el timeout de Iconify en preview.
- `@nuxt/fonts` genera los `@font-face` en build y sirve las fuentes desde `/fonts/…`.
- `VT323` se conserva en `public/fonts/` para un futuro tema terminal, pero no está conectada.
- Contraste verificado: `brand-900` sobre fondo claro ≈ 5.21:1; `brand-400` sobre fondo oscuro ≈ 11.49:1.
- Los componentes en subcarpetas se usan con prefijo (`LayoutSiteHeader`, `SiteSectionHeading`); se corrigió el layout y las páginas tras detectarlo en runtime.
- Advertencias no bloqueantes: `NDT_DEP_0005` (Nuxt DevTools) y `css.devSourcemap` deprecado.
- Advertencia de CI: `actions/checkout@v4`, `actions/setup-node@v4` y `pnpm/action-setup@v4` usan Node 20; revisar actualización en Fase 6.

## Fase 1 — Arquitectura y diseño (en preparación)

- [x] 1.0 Cuestionario de arquitectura respondido
- [x] 1.1 Decisiones de producto: idioma/URLs, tema, contacto, CV
- [x] 1.2 Mapa de rutas y navegación — `docs/architecture/routes.md`
- [x] 1.3 Modelo de contenido v1, relaciones y reglas de validación — `docs/architecture/content-model.md`
- [x] 1.4 Tokens: color, tipografía, espaciado, radios, motion — `docs/architecture/design-tokens.md` y `main.css` en capas (sin sombras por ahora)
- [x] 1.5 Selección de fuentes e iconos; estrategia de carga — `docs/architecture/typography-and-icons.md`
- [x] 1.6 Shell: header, footer, contenedor, grid, skip link — `app/layouts/default.vue` y `app/components/layout/`
- [x] 1.7 Inventario de componentes y estados — `docs/architecture/components.md`
- [x] 1.8 Wireframe y prototipo visual de home — `docs/architecture/home-wireframe.md` y `app/pages/index.vue`
- [x] 1.9 Baseline de accesibilidad y contraste — `docs/architecture/accessibility.md`
- [x] 1.10 ADRs: rendering, contenido, estilos, i18n, testing — `docs/adr/0001` a `0005`

**Criterio de cierre:** prototipo de home aprobado, tokens implementados, shell navegable, ADRs escritos. Sin contenido final.

## Fases siguientes (resumen)

- [ ] **Fase 2 — Interfaz:** layout, header, hero, proyectos, experiencia, skills, formación, contacto, responsive, motion, a11y, performance.
- [ ] **Fase 3 — Contenido:** Content + Zod, colecciones, schemas, contenido real, páginas de detalle, validación, JSON export.
- [ ] **Fase 4 — Funcionalidades:** búsqueda, filtros, i18n, CV imprimible + JSON Resume, contacto, IA (solo si se aprueba).
- [ ] **Fase 5 — Calidad:** Vitest, Playwright, axe, SEO, performance, seguridad, cross-browser.
- [ ] **Fase 6 — Despliegue:** Vercel, dominio, CI final, Search Console, monitorización, mantenimiento.

## Fase 2 — Interfaz: terminal retro Nivel 2 (cerrada)

Dirección artística aprobada: **terminal retro editorial**, paleta **Matrix dark** (default) + **Mint light**, pixel art como firma (avatar + favicon del propietario).

- [x] 2.1 Tokens: paleta Matrix (`#50d890`/`#4f98ca`/`#effffb`/fondo `#0b0f0c` + superficies `#272727`) y Mint light. Fix de emisión con `@theme static`. — `4eeb841`, `b5798c6`
- [x] 2.2 Tipografía final: Geist (cuerpo), Audiowide (titulares), VT323 (pixel/terminal). — `929ead7`
- [x] 2.3 Favicon pixel conectado al head + avatar por tema (webp) con marco y glow. — `b8c8578`, `69e85d2`
- [x] 2.4 Shell: nav 6 ítems con iconos, drawer `> menu`, footer informativo, hovers verdes, speed dial con anillo de progreso. — `1958e93`, `69e85d2`
- [x] 2.5 Hero terminal estilo Warp: ventana, `$ whoami`, typewriter, cursor `_`, estado como comentarios. — `627d641`
- [x] 2.6 Secciones: experiencia/logros en formato log (borde + hover), skills con títulos VT323 verdes e iconos, sin sección de contacto en la home. CV sin página: botón con toast (generación real del PDF aplazada por seguridad). — `9a3bcda`, `223791d`
- [x] 2.7 Estados interactivos: presión/transiciones en botones, lift+sombra en tarjetas, barra de progreso superior, reveal de secciones, toast VT323, transiciones de tema y página, **splash screen** tipo arranque con failsafes. — `a3d5083`
- [x] 2.8 Responsive 360–1440 + landscape: avatar pequeño en móvil, footer 2 columnas, nav compacta, feedback táctil. — `57152c8`
- [x] 2.9 Accesibilidad: foco dashed verde uniforme (fuera de capas), contraste AA verificado con `scripts/check-contrast.mjs` (bordes acentuados ajustados), flujo de teclado completo, selector de idiomas tipo country-picker. — `06be42c`
- [x] 2.10 SEO base: og:image 1200×630 (capturada desde HTML con las fuentes reales) + Open Graph; sitemap/robots esperan al dominio (Fase 6). Metadatos por página ya con i18n.

### Reglas de proceso heredadas de Fase 2 (ver `AGENTS.md`)

- Vitest + `@nuxt/test-utils` en el flujo: cada feature trae sus pruebas (`tests/`, 14 pruebas).
- Sin confirmación del usuario no se commitea.
- Errores de consola bloqueantes; warnings se resuelven cuando es posible.
- Registro de errores y soluciones en `AGENTS.md` sección 10.

### Cambios de alcance registrados

- Temas estacionales → **rechazados**; solo dark (default) + light.
- CV: página `/cv` **eliminada**; botón genera el PDF en cliente — jsPDF instalado y **retirado** pendiente revisión de seguridad; mientras tanto el botón informa "próximamente".
- Hero sin foto: avatar pixel-art del propietario en ambos temas.

## Skills y herramientas

- **Instaladas y versionadas** en `.agents/skills/` (`skills-lock.json`): `conventional-commits`, `github-issues`, `nuxt`, `nuxt-ui`, `tailwind-4-docs`, `vue-best-practices`, `frontend-design`, `accessibility`, `find-skills`.
- **No instalada:** `gh-cli` (el instalador pidió selección interactiva). Se usa `gh` directamente.
- **Eliminadas el 2026-11-29:** `webapp-testing` y `playwright-best-practices` porque no son necesarias para la fase de diseño. Se reevaluarán en Fase 5.
- **Pendientes por fase:** `nuxt-content`, `nuxt-seo` (Fases 3 y 5).
- **MCPs:** `nuxt`, `context7` y `playwright` configurados. Playwright MCP fijado a `0.0.86`.
### MCPs (configurados en OpenCode)

| MCP | Ubicación | Estado | Notas |
|---|---|---|---|
| `nuxt` | Global | Conectado | Docs oficiales de Nuxt, módulos alojados en nuxt.com, changelogs. Sin autenticación. |
| `context7` | Global | Conectado | OAuth activo. Docs de librerías externas. |
| `playwright` | Proyecto (`opencode.json`) | Conectado | Versión fijada `0.0.86`. Usar en diseño y UI para snapshots, screenshots, viewport y consola. |

Notas para el futuro:
- **Vercel MCP:** evaluar en Fase 6 para logs y previews, cuando el proyecto esté conectado.
- **GitHub MCP:** no se usará; `gh` ya cubre issues, PR y CI.

## GitHub

- Labels `phase:0`–`phase:6`, `area:*` y `priority:*` creados.
- Milestones `Phase 0`–`Phase 6` creados.
- Issue #1: asociado al milestone `Phase 0` con label `phase:0`. El token ya permite editar issues, labels y milestones.

## Entorno verificado

| Herramienta | Versión |
|---|---|
| Node.js | 24.19.0 |
| pnpm | 11.23.0 |
| Git | 2.56.1 |
| OpenCode | 2.4.2 |
| GitHub CLI | 2.106.0 (autenticado como `MCEI-TZ`) |
| Vercel CLI | no instalada |

## Comandos

```bash
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm typecheck
```

## Registro de hitos

- [x] **Hito 0:** entorno reproducible, scaffold, tema base, CI y build local; mergeado en `main`.
- [ ] **Hito 1:** arquitectura, rutas, modelo de contenido, tokens y prototipo de home aprobados.
- [ ] **Hito 2:** interfaz completa responsive, accesible y rápida.
- [ ] **Hito 3:** contenido real validado y export JSON versionado.
- [ ] **Hito 4:** búsqueda, filtros, i18n y CV (IA fuera de alcance por ahora).
- [ ] **Hito 5:** tests, accesibilidad, SEO, rendimiento y seguridad verificados.
- [ ] **Hito 6:** producción en Vercel, dominio, analítica y mantenimiento.

## Decisiones de arquitectura (Fase 1)

| Tema | Decisión |
|---|---|
| Slugs ES | Traducidos: `/es/proyectos`, `/es/experiencia`, `/es/habilidades`, `/es/formacion`, `/es/logros`, `/es/sobre-mi`, `/es/contacto`, `/es/cv`. |
| Slugs EN | `/projects`, `/experience`, `/skills`, `/education`, `/achievements`, `/about`, `/contact`, `/cv`. |
| Agrupación | Cursos y certificaciones dentro de `/education`. Publicaciones dentro de `/achievements`. |
| Menú | Ocho elementos visibles en escritorio: Proyectos, Experiencia, Stack, Formación, Logros, Sobre mí, Contacto, CV. |
| Proyectos | Casos de estudio solo en inglés por ahora. |
| Contenido bilingüe | Carpetas `content/en/` y `content/es/` con los mismos nombres de archivo. Script de paridad en Fase 3. |
| Redacción ES | Escrita por el propietario. |
| i18n | `@nuxtjs/i18n` 10.7.0 adelantado a Fase 1. Ver `docs/adr/0001-i18n-with-nuxt-i18n.md`. |
| Paleta | Por defecto: `emerald` (primario), `sky` (secundario), `slate` (neutro). Alternativas A, B y C quedan como opción futura. |
| Temas estacionales | Idea registrada para después del lanzamiento (Navidad, Día de Muertos, Halloween). No se implementa en el MVP. Ver `docs/architecture/design-tokens.md`. |
| Autenticación MCP | Context7 con OAuth (`https://mcp.context7.com/mcp/oauth`). Sin API key en el repo. |
| MVP | Experiencia: 2 (internado y puesto actual). Proyectos: 2–3, los más importantes. |

## Próximo paso

1. Verificar lint, typecheck y build con los cambios de Fase 1.
2. Publicar la rama, abrir PR y esperar revisión.
3. Tras el merge, iniciar Fase 2 con la interfaz real sobre este shell y este modelo de contenido.

Si se interrumpe la sesión, retomar desde la primera casilla sin marcar de Fase 1.
