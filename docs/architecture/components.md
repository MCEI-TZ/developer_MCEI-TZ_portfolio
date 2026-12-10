# Inventario de componentes

> Tarea 1.7 de Fase 1, actualizada al cierre de Fase 2 (2026-12). Estado actual y componentes previstos.

## Componentes propios

| Componente | Ubicación | Estado | Responsabilidad |
|---|---|---|---|
| `SiteHeader` | `app/components/layout/` | Implementado | Toolbar sticky, nav con iconos, drawer `> menu` y acciones |
| `SiteFooter` | `app/components/layout/` | Implementado | Footer informativo: identidad, estado, navegación, enlaces |
| `LocaleSwitcher` | `app/components/layout/` | Implementado | `USelectMenu` tipo country-picker con banderas; móvil solo bandera |
| `SectionHeading` | `app/components/site/` | Implementado | Título y descripción de sección |
| `PagePlaceholder` | `app/components/site/` | Implementado | Página vacía mientras llega el contenido real |
| `Splash` | `app/components/site/` | Implementado | Splash de arranque tipo terminal; se oculta con fuentes listas, failsafe 4s, `<noscript>` |
| `ScrollProgress` | `app/components/site/` | Implementado | Barra de progreso de lectura fija arriba |
| `BackToTopButton` | `app/components/site/` | Implementado | Speed dial flotante con anillo de progreso de scroll |
| `CvDownloadButton` | `app/components/site/` | Implementado | Botón de descarga del CV; la generación real del PDF entra tras revisión de seguridad |
| `ProjectCard` | `app/components/site/` | Previsto | Tarjeta editorial de proyecto (Fase 3) |
| `ExperienceCard` | `app/components/site/` | Previsto | Entrada de experiencia en formato log (Fase 3) |
| `SkillGroup` | `app/components/site/` | Previsto | Grupo de skills con badges (Fase 3) |
| `EducationItem` | `app/components/site/` | Previsto | Entrada de formación (Fase 3) |
| `AchievementItem` | `app/components/site/` | Previsto | Entrada de logro en formato log (Fase 3) |

## Componentes de Nuxt UI usados

| Componente | Uso |
|---|---|
| `UApp` | Raíz de la aplicación |
| `USlideover` | Drawer lateral de navegación |
| `UFooter` | Pie de página |
| `UNavigationMenu` | Navegación del drawer |
| `UColorModeButton` | Cambio de tema |
| `USelectMenu` | Selector de idiomas |
| `UButton` | Acciones |
| `UBadge` | Badges con icono y texto |
| `UContainer` | Ancho máximo del contenido |

## Iconos

| Colección | Uso |
|---|---|
| Lucide | Interfaz general y drawer |
| Simple Icons | Logos de tecnologías en proyectos y skills |

## Estados

Cada componente debe cubrir:

- Default
- Hover / Touch (`active:` en móvil)
- Focus visible (outline dashed verde, global)
- Active (hundimiento `scale(0.96)`)
- Disabled (si aplica)
- Reduced motion (todo instantáneo)

## Pruebas

- Los componentes con lógica tienen tests Vitest en `tests/components/` (14 pruebas al cierre de Fase 2).
- Cada componente nuevo se añade aquí antes de escribir código.

## Reglas

- Nuxt auto-importa los componentes con prefijo de carpeta: `layout/SiteHeader.vue` se usa como `<LayoutSiteHeader />` y `site/SectionHeading.vue` como `<SiteSectionHeading />`.
- Un componente no accede a la API de contenido directamente; recibe datos por props.
- Un componente no define colores propios; usa tokens semánticos.
- Si un componente solo se usa una vez y es simple, se evalúa si realmente hace falta extraerlo.
