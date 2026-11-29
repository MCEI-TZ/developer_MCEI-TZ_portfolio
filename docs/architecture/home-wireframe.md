# Wireframe de la home

> Tarea 1.8 de Fase 1 (issue #4). Prototipo implementado en `app/pages/index.vue`.

## Wireframe

```text
┌─────────────────────────────────────────────────────┐
│ Header: MCEI·TZ · Projects · Experience · … · CV    │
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
│  • API gateway        Node.js · PostgreSQL · Redis  │
│  • Data pipeline      Python · Kafka · TimescaleDB │
│  • Job scheduler      Go · PostgreSQL · Docker     │
├─────────────────────────────────────────────────────┤
│ Experience                                           │
│  2025 — Present                                      │
│  Backend Engineer · Example Company                 │
│                                                     │
│  2024 — 2025                                        │
│  Backend Intern · Example Startup                   │
├─────────────────────────────────────────────────────┤
│ Skills                                              │
│  Languages        Data                              │
│  Infrastructure   Practices                         │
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
- Metadatos en `font-mono`, sin mayúsculas sostenidas.

## Composición

- El hero usa una rejilla de 12 columnas: 8 para el mensaje y 4 para el estado.
- Las secciones se separan con `border-b`, no con tarjetas.
- Los proyectos usan filas divididas, no una cuadrícula de tarjetas iguales.
- La experiencia usa una línea de tiempo vertical.
- Las habilidades se agrupan en dos columnas.

## Notas del prototipo

- El contenido es placeholder y se reemplaza en Fase 3.
- Los textos de la interfaz ya son bilingües.
- El diseño evita el patrón genérico de hero con degradado y tarjetas redondeadas.
