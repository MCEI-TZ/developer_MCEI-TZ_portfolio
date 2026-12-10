# Tipografía e iconos

> Tarea 1.5 de Fase 1, actualizada en Fase 2 (2026-12). Implementación en `nuxt.config.ts`, `app/assets/css/main.css` y `public/fonts/`.

## Tipografía (3 familias, máximo acordado)

| Token | Familia | Pesos | Uso |
|---|---|---|---|
| `--font-sans` | Geist | 100–900 | Cuerpo, botones, navegación |
| `--font-display` | Audiowide | 400 | Titulares, logo y nombres de proyecto |
| `--font-pixel` | VT323 | 400 | Prompts (`$ whoami`), etiquetas técnicas, fechas, cursor `_`, aviso "próximamente" |

Decisiones:
- **VT323 sustituyó a Silkscreen y JetBrains Mono** (2026-12-01): pixel-terminal genuino, una sola fuente de carácter.
- Los metadatos y fechas usan VT323 a `text-sm` o superior (a tamaños muy chicos pierde legibilidad).
- No se usan más de dos familias en una misma línea.
- Geist se restauró como cuerpo: las fuentes de display no aguantan párrafos.

## Carga

Todas las fuentes están self-hosteadas en `public/fonts/`:

```text
public/fonts/
├── Audiowide/Audiowide-Regular.woff2 (+ ttf)
├── Geist/Geist-Variable.woff2
└── VT323/VT323-Regular.woff2 (+ ttf)
```

- `@nuxt/fonts` genera los `@font-face` en build y añade `<link rel="preload">`.
- No hay peticiones a Google Fonts en runtime.
- Favicon: set completo en `public/favicon_io/` (ico, 16/32/192/512, apple-touch, webmanifest) conectado en `app.head.link`.

## Iconos

| Colección | Uso |
|---|---|
| Lucide | Interfaz: menú, tema, navegación, drawer, skills, flechas |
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
- Un botón solo con icono lleva `aria-label` (localizado: "Menú"/"Abrir menú", etc.).
- Los iconos no reemplazan texto en la navegación.
- El icono no define color; hereda el color semántico del componente.
- Banderas de idiomas: emoji (🇺🇸/🇲🇽) en el `USelectMenu`; en Windows se degradan a código de país, por eso el texto siempre acompaña.

## Imágenes de identidad

- Avatar pixel-art del propietario en **webp**, una versión por tema: `public/images/Dark_Theme_Pixel_Avatar.webp` y `Light_Theme_Pixel_Avatar.webp` (conmutan por CSS `dark:`).
- `og:image` 1200×630 (`public/images/og-image.png`): capturada desde HTML con las fuentes reales; tarjeta terminal para compartir enlaces.

## Accesibilidad

- Contraste objetivo WCAG 2.2 AA (verificado con `scripts/check-contrast.mjs`).
- Foco visible: outline 2px dashed en `--ui-primary`, global y uniforme.
- `prefers-reduced-motion` desactiva typewriter, cursor y splash. Ver `design-tokens.md`.
