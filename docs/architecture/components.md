# Inventario de componentes

> Tarea 1.7 de Fase 1 (issue #4). Estado actual y componentes previstos.

## Componentes propios

| Componente | Ubicación | Estado | Responsabilidad |
|---|---|---|---|
| `SiteHeader` | `app/components/layout/` | Implementado | Logo, navegación, idioma y tema |
| `SiteFooter` | `app/components/layout/` | Implementado | Copyright y enlace a GitHub |
| `LocaleSwitcher` | `app/components/layout/` | Implementado | Cambiar de idioma conservando la ruta |
| `SectionHeading` | `app/components/site/` | Implementado | Título y descripción de sección |
| `PagePlaceholder` | `app/components/site/` | Implementado | Página vacía mientras llega el contenido real |
| `ProjectCard` | `app/components/site/` | Previsto | Tarjeta de proyecto en `/projects` |
| `ExperienceTimeline` | `app/components/site/` | Previsto | Línea de tiempo en `/experience` |
| `SkillGroup` | `app/components/site/` | Previsto | Grupo de tecnologías en `/skills` |
| `EducationItem` | `app/components/site/` | Previsto | Entrada de formación en `/education` |
| `AchievementItem` | `app/components/site/` | Previsto | Entrada de logro en `/achievements` |
| `ContactCard` | `app/components/site/` | Previsto | Bloque de contacto en `/contact` |

## Componentes de Nuxt UI usados

| Componente | Uso |
|---|---|
| `UApp` | Raíz de la aplicación |
| `UHeader` / `UFooter` | Shell |
| `UNavigationMenu` | Navegación de escritorio y móvil |
| `UColorModeButton` | Cambio de tema |
| `UButton` | Acciones |
| `UBadge` | Etiquetas de stack |
| `UContainer` | Ancho máximo del contenido |

## Estados

Cada componente debe cubrir:

- Default
- Hover
- Focus visible
- Active
- Disabled (si aplica)
- Reduced motion

## Reglas

- Un componente no accede a la API de contenido directamente; recibe datos por props.
- Un componente no define colores propios; usa tokens semánticos.
- Un componente nuevo se añade aquí antes de escribir código.
- Si un componente solo se usa una vez y es simple, se evalúa si realmente hace falta extraerlo.
