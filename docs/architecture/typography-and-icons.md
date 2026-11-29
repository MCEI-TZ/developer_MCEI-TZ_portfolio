# Tipografía e iconos

> Tarea 1.5 de Fase 1 (issue #4). Implementación en `nuxt.config.ts`, `app/assets/css/main.css` y `package.json`.

## Tipografía

| Token | Familia | Pesos | Uso |
|---|---|---|---|
| `--font-sans` | Geist | 400, 500, 600, 700 | Texto general, botones, navegación |
| `--font-display` | Instrument Serif | 400, italic | Titulares editoriales |
| `--font-mono` | JetBrains Mono | 400, 500 | Etiquetas técnicas, fechas, metadatos |

Reglas:
- Un titular usa `font-display`; nunca `font-mono`.
- Un metadato usa `font-mono`; nunca `font-display`.
- El cuerpo usa `font-sans`.
- No se mezclan más de dos familias en una misma línea.

## Carga

Las fuentes se descargan con `@nuxt/fonts` en build y se sirven desde el bundle. No hay peticiones de red en runtime.

Configuración actual:

```ts
fonts: {
  families: [
    { name: 'Geist', provider: 'google', weights: [400, 500, 600, 700] },
    { name: 'Instrument Serif', provider: 'google', weights: [400], styles: ['normal', 'italic'] },
    { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] },
  ],
}
```

## Iconos

- Colección: **Lucide**, instalada localmente con `@iconify-json/lucide`.
- Formato: `i-lucide-<name>`.
- No se usan icon fonts ni sprites manuales.
- No se añade otra colección sin aprobación.

### Reglas de uso

- Un icono decorativo se marca con `aria-hidden="true"`.
- Un botón solo con icono lleva `aria-label` con la acción.
- Los iconos no reemplazan texto en enlaces de navegación.
- El icono no define el color; hereda el color semántico del componente.

## Accesibilidad

- Los textos siguen WCAG 2.2 AA.
- El foco visible usa el color primario y `outline-offset`.
- `prefers-reduced-motion` desactiva animaciones en `main.css`.
