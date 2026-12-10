# Mapa de rutas y navegación

> Tarea 1.2 de Fase 1 (issue #4). Estado: propuesta para revisión.
> Idioma por defecto: inglés en `/`. Español en `/es`, con slugs traducidos.

## Principios

- Inglés sin prefijo; español con prefijo `/es`.
- Slugs en minúsculas, con guiones, sin acentos.
- Sin barra final. Sin redirecciones por ahora.
- Todas las páginas públicas se prerenderizan (ver `docs/PROGRESS.md`, decisión de render híbrido).
- Cada página tiene una sola URL canónica por idioma.

## Rutas públicas

| Página | EN | ES | Fuente de contenido | Render | En menú |
|---|---|---|---|---|---|
| Inicio | `/` | `/es` | `profile`, `projects`, `experience`, `skills`, `education`, `achievements` | Prerender | Logo |
| Proyectos | `/projects` | `/es/proyectos` | `projects` | Prerender | Sí |
| Caso de estudio | `/projects/[slug]` | `/es/proyectos/[slug]` | `projects` (cuerpo MDC) | Prerender | No |
| Experiencia | `/experience` | `/es/experiencia` | `experience` | Prerender | Sí |
| Stack y skills | `/skills` | `/es/habilidades` | `skills` | Prerender | Sí |
| Formación | `/education` | `/es/formacion` | `education`, `courses`, `certifications` | Prerender | Sí |
| Logros | `/achievements` | `/es/logros` | `achievements`, `publications` | Prerender | Sí |
| Sobre mí | `/about` | `/es/sobre-mi` | `pages/about` | Prerender | Sí |
| Contacto | `/contact` | `/es/contacto` | `profile` | Prerender | Sí |

**CV (cambio 2026-12-02):** la página `/cv` **fue eliminada**. El CV se descarga desde un botón (`CvDownloadButton`) en header y footer. La generación del PDF en cliente entra tras revisión de seguridad (fase posterior); mientras tanto el botón informa que estará disponible pronto. `/cv.json` (JSON Resume) se mantiene previsto para Fase 3/4.

## Rutas técnicas

| Ruta | Propósito | Render | Indexable |
|---|---|---|---|
| `/cv.json` | Export JSON Resume (EN) | Prerender | Sí |
| `/es/cv.json` | Export JSON Resume (ES) | Prerender | Sí |
| `/api/portfolio.json` | Snapshot versionado del contenido (Fase 3) | Prerender | No |
| `/404` (cualquier ruta no existente) | Página de error con estado HTTP 404 real | Dinámico | No |

Notas:
- `/api/portfolio.json` se implementa en Fase 3. Se documenta aquí para que el modelo de contenido lo considere.
- No hay ruta de IA. Queda fuera de alcance según la decisión de la Fase 0.
- `sitemap.xml` y `robots.txt` esperan al dominio real (Fase 6).

## Menú principal

Orden en escritorio (nav visible ≥1024px): **Inicio · Sobre mí · Proyectos · Stack · Contacto**, más botón "Descargar CV" junto a idioma y tema en la barra superior.

- Por debajo de 1024px: drawer lateral izquierdo con prompt `> menu` y los nueve enlaces (incluye Home).
- Selector de idioma tipo *country picker* (`USelectMenu`) con banderas; en móvil muestra solo la bandera.
- Logo `MCEI-TZ` (favicon pixel + VT323) enlaza a la home del idioma actual.

## Pie de página

- Informativo: identidad + tagline, disponibilidad, ubicación, navegación (6 rutas), GitHub/Contacto/CV, y nota de copyright.
- El "volver arriba" es un botón flotante (*speed dial*) con anillo de progreso de scroll, no parte del footer.

## Idioma

- Cada página tiene su equivalente en el otro idioma con el mismo contenido lógico.
- El cambio de idioma lleva al equivalente traducido de la página actual, no a la home.
- `lang` en `<html>` según la ruta (`en` o `es`).
- `hreflang` y `canonical` por página se implementan en Fase 4 (i18n) y Fase 5 (SEO).

## SEO y estructura

- Un único `h1` por página.
- Breadcrumbs en `/projects/[slug]` (Inicio › Proyectos › Título).
- Títulos con plantilla: `Página · MCEI-TZ`.
- `sitemap.xml` incluye todas las rutas públicas de ambos idiomas.
- `robots.txt` no bloquea rutas públicas.

## Errores y casos límite

- Proyecto inexistente en `/projects/[slug]`: 404 real.
- Idioma no soportado (`/fr`): 404 real.
- Los casos de estudio están solo en inglés. No se definen rutas `/es/proyectos/[slug]` por ahora; el tratamiento de proyectos en español se revisa si se traducen en el futuro.

## Decisiones cerradas en esta revisión

- Menú: ocho elementos visibles en escritorio.
- Slug en español de la página de stack: `habilidades`.
