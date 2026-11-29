# Inventario de componentes

> Tarea 1.7 de Fase 1 (issue #4). Estado actual y componentes previstos.

## Componentes propios

| Componente | Ubicación | Estado | Responsabilidad |
|---|---|---|---|
| `SiteHeader` | `app/components/layout/` | Implementado | Toolbar sticky, nav reducida, drawer y acciones |
| `SiteFooter` | `app/components/layout/` | Implementado | Copyright y enlace a GitHub |
| `LocaleSwitcher` | `app/components/layout/` | Implementado | Dropdown de idiomas con `SwitchLocalePathLink` que conserva la ruta actual |
| `SectionHeading` | `app/components/site/` | Implementado | Título y descripción de sección |
| `PagePlaceholder` | `app/components/site/` | Implementado | Página vacía mientras llega el contenido real |
| `ProjectCard` | `app/components/site/` | Previsto | Tarjeta editorial de proyecto |
| `ExperienceCard` | `app/components/site/` | Previsto | Tarjeta de experiencia |
| `SkillGroup` | `app/components/site/` | Previsto | Grupo de skills con badges |
| `EducationItem` | `app/components/site/` | Previsto | Entrada de formación |
| `AchievementItem` | `app/components/site/` | Previsto | Entrada de logro |
| `ContactCard` | `app/components/site/` | Previsto | Bloque de contacto |

## Componentes de Nuxt UI usados

| Componente | Uso |
|---|---|
| `UApp` | Raíz de la aplicación |
| `USlideover` | Drawer lateral de navegación |
| `UFooter` | Pie de página |
| `UNavigationMenu` | Navegación del drawer |
| `UColorModeButton` | Cambio de tema |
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
- Hover
- Focus visible
- Active
- Disabled (si aplica)
- Reduced motion

## Reglas

- Nuxt auto-importa los componentes con prefijo de carpeta: `layout/SiteHeader.vue` se usa como `<LayoutSiteHeader />` y `site/SectionHeading.vue` como `<SiteSectionHeading />`.
- Un componente no accede a la API de contenido directamente; recibe datos por props.
- Un componente no define colores propios; usa tokens semánticos.
- Un componente nuevo se añade aquí antes de escribir código.
- Si un componente solo se usa una vez y es simple, se evalúa si realmente hace falta extraerlo.
