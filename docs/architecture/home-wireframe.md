# Wireframe de la home

> Tarea 1.8 de Fase 1 (issue #4). Prototipo implementado en `app/pages/index.vue`.

## Wireframe

```text
┌─────────────────────────────────────────────────────┐
│ Toolbar: [Menú]      MCEI·TZ      [EN/ES] [Tema]    │
│ Nav: Projects · Experience · Stack · Contact         │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Backend engineer                                   │
│  Systems that stay quiet under load.                │
│                                                     │
│  Description …                       ┃ Now          │
│                                      ┃ Focus        │
│  [View projects] [Contact]           ┃ Availability │
│                                                     │
├─────────────────────────────────────────────────────┤
│ Projects                                            │
│  ┌──────────────────┐  ┌──────────────────┐         │
│  │ API gateway      │  │ Data pipeline    │         │
│  │ Description      │  │ Description      │         │
│  │ [Node] [PG] [R]  │  │ [Py] [Kafka] [TS]│         │
│  └──────────────────┘  └──────────────────┘         │
├─────────────────────────────────────────────────────┤
│ Experience                                          │
│  ┌──────────────────┐  ┌──────────────────┐         │
│  │ Backend Engineer │  │ Backend Intern   │        │
│  │ Example Company  │  │ Example Startup  │         │
│  └──────────────────┘  └──────────────────┘         │
├─────────────────────────────────────────────────────┤
│ Stack                                               │
│  Languages        Data                              │
│  [TS] [Python] [Go]                                │
│  Infrastructure   Practices                        │
│  [Docker] [Actions] [Vercel]                        │
├─────────────────────────────────────────────────────┤
│ Education                                           │
│  Bachelor of Science in Computer Science            │
├─────────────────────────────────────────────────────┤
│ Achievements                                        │
│  Internal reliability award                         │
│  Talk: Practical backend observability              │
├─────────────────────────────────────────────────────┤
│ Contact                                             │
│  [Contact] [GitHub]                                 │
└─────────────────────────────────────────────────────┘
```

## Jerarquía

- Un único `h1` por página.
- `h2` para cada sección.
- `h3` para cada proyecto, rol, formación o logro.
- Etiquetas técnicas con Silkscreen.
- Titulares con Audiowide.

## Composición

- Hero en rejilla de 12 columnas: 8 para el mensaje y 4 para el estado.
- Proyectos en tarjetas editoriales a dos columnas.
- Experiencia en tarjetas apiladas a dos columnas.
- Skills agrupados por categoría, con badges de icono + texto.
- Educación en lista simple.
- Logros en lista editorial.
- Contacto con dos CTAs.

## Interacción

- Tarjetas con transición de borde en hover.
- Badges con fondo suave y icono de la tecnología.
- Enlaces con color primario y foco visible.
- `prefers-reduced-motion` desactiva animaciones.

## Notas del prototipo

- El contenido es placeholder y se reemplaza en Fase 3.
- Los textos de la interfaz son bilingües.
- El diseño evita el patrón genérico de hero con degradado y tarjetas iguales.

## Refinamientos de Fase 2

- Las secciones usan `scroll-mt-28` para compensar el header sticky.
- Los CTAs principales usan `size="lg"`.
- La navegación de escritorio tiene hover de fondo y foco visible.
- Las tarjetas de proyectos y experiencia usan padding más amplio en escritorio y hover de borde en verde.
- El título de cada tarjeta cambia a verde en hover para reforzar la interacción.
- Formación y logros usan separadores horizontales para mantener la lectura editorial.
