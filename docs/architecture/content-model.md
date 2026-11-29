# Modelo de contenido v1

> Tarea 1.3 de Fase 1 (issue #4). Estado: propuesta para revisión.
> Implementación en Fase 3 con Nuxt Content v3 y Zod. Esta fase solo define el contrato.

## Principios

1. **Git es la fuente de verdad.** Sin base de datos ni CMS.
2. **Dos idiomas en carpetas separadas**, con los mismos nombres de archivo:
   `content/en/…` y `content/es/…`.
3. **Fechas como texto ISO**: `YYYY-MM` o `YYYY-MM-DD`. Nunca objetos `Date` en YAML.
4. **Relaciones por slug**, no por objetos anidados.
5. **Validación en build.** Un documento que no cumple el schema detiene el build.
6. **Sin campos de confidencialidad**: todo el contenido es público.
7. **Los componentes no contienen datos profesionales.** Reciben datos tipados.

## Estructura de carpetas

```text
content/
├── en/
│   ├── profile.yml
│   ├── skills.yml
│   ├── experience/
│   │   └── 2025-acme-backend.yml
│   ├── projects/
│   │   └── api-gateway.md
│   ├── education/
│   │   ├── university.yml
│   │   ├── courses.yml
│   │   └── certifications.yml
│   ├── achievements/
│   │   ├── awards.yml
│   │   └── publications.yml
│   └── pages/
│       └── about.md
└── es/
    └── (misma estructura y nombres de archivo)
```

Reglas:
- Cada locale tiene exactamente los mismos archivos. Un script de paridad (Fase 3) falla si falta alguno.
- Los slugs son iguales en ambos idiomas: `api-gateway` existe como `en/projects/api-gateway.md` y `es/projects/api-gateway.md`.
- Los datos no textuales (fechas, URLs, stack, métricas numéricas) se repiten en ambos idiomas. Solo cambian los textos.

## Colecciones

Nuxt Content v3 distingue dos tipos:
- `page`: genera ruta y tiene cuerpo Markdown/MDC.
- `data`: solo datos estructurados, sin ruta propia.

Un documento pertenece a una sola colección.

| Colección | Tipo | Ubicación | Ruta generada | Descripción |
|---|---|---|---|---|
| `profile` | data (único) | `profile.yml` | No | Identidad, enlaces, disponibilidad |
| `skills` | data (único) | `skills.yml` | No | Grupos de tecnologías con nivel y evidencia |
| `experience` | data | `experience/*.yml` | No | Trayectoria profesional |
| `projects` | page | `projects/*.md` | `/projects/[slug]` | Caso de estudio con cuerpo MDC |
| `education` | data | `education/*.yml` | No | Títulos y formación académica |
| `courses` | data | `education/courses.yml` | No | Cursos completados |
| `certifications` | data | `education/certifications.yml` | No | Certificaciones con credencial |
| `achievements` | data | `achievements/awards.yml` | No | Logros y reconocimientos |
| `publications` | data | `achievements/publications.yml` | No | Artículos, charlas y contribuciones |
| `pages` | page | `pages/*.md` | `/about` | Contenido narrativo largo |

Notas:
- `courses`, `certifications`, `awards` y `publications` son listas. Cada colección `data` contiene un arreglo de entradas, para que el orden y el agrupado sean explícitos.
- En Nuxt Content v3, `education/courses.yml` y `education/certifications.yml` deben pertenecer a colecciones distintas con sus propios `source`. Se resuelve en Fase 3 con `content.config.ts`.

## Campos comunes

| Campo | Tipo | Obligatorio | Uso |
|---|---|---|---|
| `published` | boolean | Sí (default `true`) | Permite borradores |
| `featured` | boolean | No (default `false`) | Selección para la home |
| `order` | number | No | Orden manual cuando las fechas no bastan |
| `updatedAt` | string `YYYY-MM-DD` | No | SEO y mantenimiento |
| `tags` | string[] | No | Filtros y búsqueda (Fase 4) |

## Entidades

### profile (único)

| Campo | Tipo | Ejemplo |
|---|---|---|
| `name` | string | `Mexzjhakob Cyro Eduardo I Toledo Zamora` |
| `brand` | string | `MCEI-TZ` |
| `headline` | string | `Backend engineer` |
| `summary` | string (20–280) | Resumen de una o dos frases |
| `bio` | MDC (cuerpo) | Texto largo en `pages/about.md`, no aquí |
| `location` | string | `Ciudad, País` |
| `availability` | enum | `open`, `selective`, `closed` |
| `email` | email | Correo de contacto |
| `links` | `{ label, url }[]` | GitHub, LinkedIn, otros |
| `languages` | `{ name, level }[]` | Idiomas hablados |

### skills (único)

```yaml
groups:
  - name: Languages
    items:
      - name: TypeScript
        level: advanced        # basic | working | advanced | expert
        years: 5
        evidence: [api-gateway]   # slugs de proyectos o experiencia
```

Reglas: `name` único por grupo. `evidence` debe apuntar a slugs existentes.

### experience

| Campo | Tipo | Obligatorio |
|---|---|---|
| `company` | string | Sí |
| `role` | string | Sí |
| `location` | string | No |
| `workMode` | enum `remote` / `hybrid` / `onsite` | No |
| `start` | `YYYY-MM` | Sí |
| `end` | `YYYY-MM` o `null` (actual) | Sí |
| `highlights` | string[] (máx. 6) | Sí |
| `stack` | string[] | Sí |
| `projects` | slug[] | No |

Nombre de archivo: `YYYY-empresa-rol.yml`.

### projects (page)

Frontmatter:

| Campo | Tipo | Obligatorio |
|---|---|---|
| `title` | string (3–80) | Sí |
| `summary` | string (20–280) | Sí |
| `role` | string | Sí |
| `status` | enum `production` / `open-source` / `prototype` / `archived` | Sí |
| `start` | `YYYY-MM` | Sí |
| `end` | `YYYY-MM` o `null` | No |
| `stack` | string[] (mín. 1) | Sí |
| `categories` | enum `backend` / `fullstack` / `devops` / `tooling` / `ai` | No |
| `metrics` | `{ label, value, context? }[]` | No |
| `links` | `{ repo?, demo?, docs? }` (URLs) | No |
| `featured` | boolean | No |
| `order` | number | No |
| `published` | boolean | Sí |

Cuerpo MDC: caso de estudio con secciones fijas recomendadas: *Contexto*, *Problema*, *Decisiones*, *Resultado*, *Lo que aprendí*.

### education

| Campo | Tipo | Obligatorio |
|---|---|---|
| `institution` | string | Sí |
| `degree` | string | Sí |
| `field` | string | Sí |
| `start` | `YYYY-MM` | Sí |
| `end` | `YYYY-MM` o `null` | Sí |
| `status` | enum `completed` / `in-progress` | Sí |
| `highlights` | string[] | No |

### courses

| Campo | Tipo | Obligatorio |
|---|---|---|
| `title` | string | Sí |
| `provider` | string | Sí |
| `date` | `YYYY-MM` | Sí |
| `duration` | string | No |
| `certificateUrl` | URL | No |
| `skills` | string[] | No |

### certifications

| Campo | Tipo | Obligatorio |
|---|---|---|
| `name` | string | Sí |
| `issuer` | string | Sí |
| `issued` | `YYYY-MM` | Sí |
| `expires` | `YYYY-MM` o `null` | No |
| `credentialId` | string | No |
| `credentialUrl` | URL | No |
| `skills` | string[] | No |

### achievements (awards)

| Campo | Tipo | Obligatorio |
|---|---|---|
| `title` | string | Sí |
| `issuer` | string | No |
| `date` | `YYYY-MM` | Sí |
| `category` | enum `award` / `hackathon` / `recognition` / `other` | Sí |
| `description` | string | No |
| `url` | URL | No |

### publications

| Campo | Tipo | Obligatorio |
|---|---|---|
| `title` | string | Sí |
| `type` | enum `article` / `talk` / `contribution` / `other` | Sí |
| `venue` | string | No |
| `date` | `YYYY-MM` | Sí |
| `url` | URL | No |
| `summary` | string | No |

### pages

- `about.md`: frontmatter con `title`, `description`, `updatedAt`; cuerpo MDC.

## Relaciones

- `experience.projects[]` → `projects.slug`.
- `skills.groups[].items[].evidence[]` → `projects.slug` o `experience` por `company-role`.
- `courses.skills[]`, `certifications.skills[]` → nombres de `skills`.

El script de validación (Fase 3) comprueba:
- Ausencia de referencias huérfanas.
- Paridad de archivos entre `en/` y `es/`.
- Fechas válidas y `start <= end`.
- Slugs únicos por colección.
- URLs con protocolo `https://`.

## Exportaciones derivadas

- `/api/portfolio.json`: snapshot con `schemaVersion: 1`, generado en build a partir de las colecciones.
- `/cv.json`: mapeo a JSON Resume (`basics`, `work`, `education`, `skills`, `projects`, `certificates`, `awards`, `publications`, `languages`).

Estas exportaciones se consumen desde las rutas definidas en `docs/architecture/routes.md`.

## Alcance del MVP (datos de ejemplo)

| Entidad | Cantidad | Detalle |
|---|---|---|
| `experience` | 2 | Un internado y un puesto actual |
| `projects` | 2–3 | Los más importantes; se definen antes de Fase 3 |
| `education` | Según el propietario | Formación académica |
| `courses`, `certifications`, `achievements`, `publications` | Según el propietario | Sin mínimo |
| `skills` | Según el propietario | Agrupadas por categoría |

Los seeds de Fase 3 se escriben en inglés y en español con el mismo nombre de archivo.

## Decisiones abiertas

- Confirmar si `skills.yml` necesita niveles numéricos o basta con los cuatro niveles propuestos.
- Confirmar si `workMode` es útil para el sitio o solo para el CV.
