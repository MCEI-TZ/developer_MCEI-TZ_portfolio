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
| CV imprimible | `/cv` | `/es/cv` | `profile`, `experience`, `education`, `skills`, `projects` | Prerender | Sí |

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

## Menú principal

Orden en escritorio: **Proyectos · Experiencia · Stack · Formación · Logros · Sobre mí · Contacto · CV**.

- Ocho elementos son muchos para la barra de escritorio. Propuesta: mostrar los primeros cinco y agrupar *Sobre mí*, *Contacto* y *CV* en un bloque secundario a la derecha. Pendiente de confirmar con el diseño (Fase 1.6).
- Móvil: menú desplegable tipo sheet con los ocho elementos, accesible por teclado.
- Selector de idioma junto al selector de tema.
- Logo `MCEI-TZ` enlaza a la home del idioma actual.

## Pie de página

- Enlaces de contacto y redes (correo, GitHub, LinkedIn).
- Enlace a `/cv` y a `/cv.json`.
- Año y nota de la versión del sitio.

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
- Ruta de caso de estudio sin versión en español: se muestra el documento en inglés con aviso, o se responde 404 en `/es`. Decisión pendiente para Fase 4; por defecto, 404 en `/es`.

## Pendiente

- Confirmar nombres de slugs en español (`habilidades` frente a `stack`).
- Confirmar que las ocho entradas del menú caben en escritorio con el diseño final.
