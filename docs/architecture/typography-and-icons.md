# Tipografía e iconos

> Tarea 1.5 de Fase 1 (issue #4). Implementación en `nuxt.config.ts`, `app/assets/css/main.css` y `public/fonts/`.

## Tipografía

| Token | Familia | Pesos | Uso |
|---|---|---|---|
| `--font-sans` | Geist | 100–900 | Texto general, botones, navegación |
| `--font-display` | Audiowide | 400 | Titulares, logo y nombres de proyectos |
| `--font-pixel` | Silkscreen | 400, 700 | Etiquetas técnicas y acentos de interfaz |
| `--font-mono` | JetBrains Mono | 100–900 | Fechas, metadatos y bloques de código |

Reglas:
- Los titulares usan `font-display` (Audiowide).
- Las etiquetas técnicas usan `font-pixel` (Silkscreen).
- El cuerpo usa `font-sans` (Geist).
- Los metadatos usan `font-mono` (JetBrains Mono).
- No se usan más de dos familias en una misma línea.

## Carga

Todas las fuentes están self-hosteadas en `public/fonts/`:

```text
public/fonts/
├── Audiowide/Audiowide-Regular.woff2
├── Geist/Geist-Variable.woff2
├── JetBrainsMono/JetBrainsMono-Variable.woff2
└── Silkscreen/
    ├── Silkscreen-Regular.woff2
    └── Silkscreen-Bold.woff2
```

- `@nuxt/fonts` genera los `@font-face` en build.
- No hay peticiones a Google Fonts en runtime.
- `VT323` se conserva en el repo para un futuro estilo terminal, pero no se usa todavía.

## Iconos

| Colección | Uso |
|---|---|
| Lucide | Interfaz general: menú, tema, navegación, prácticas |
| Simple Icons | Logos de tecnologías en proyectos y skills |

Instalación:

```json
{
  "@iconify-json/lucide": "^2.6.3",
  "@iconify-json/simple-icons": "^1.2.104"
}
```

### Reglas de uso

- Un icono decorativo lleva `aria-hidden="true"`.
- Un botón solo con icono lleva `aria-label`.
- Los iconos no reemplazan texto en la navegación.
- El icono no define color; hereda el color semántico del componente.

## Accesibilidad

- Contraste objetivo WCAG 2.2 AA.
- El foco visible usa el color primario.
- `prefers-reduced-motion` desactiva animaciones en `main.css`.
