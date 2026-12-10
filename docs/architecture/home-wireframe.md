# Wireframe de la home

> Tarea 1.8 de Fase 1, reescrita en Fase 2 (2026-12) para reflejar el hero terminal y las secciones aprobadas.

## Wireframe

```text
┌─────────────────────────────────────────────────────┐
│ Toolbar: [Menú]  (favicon)MCEI·TZ  [CV][🇺🇸 EN][Tema]│
│ Nav ≥1024px: Inicio · Sobre mí · Proyectos · Stack · │
│              Contacto (iconos + hover verde)         │
├─────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────┐ │
│ │ ● ● ●  mcei-tz           ← ventana Warp          │ │
│ │                                                 │ │
│ │ $ whoami            (frame pixel del avatar)    │ │
│ │ SYSTEMS THAT STAY QUIET UNDER LOAD_   ← h1 verde │ │
│ │ descripción                        [avatar webp] │ │
│ │ # now: …   # focus: …  # availability: …_        │ │
│ │ [📂 View projects] [✉ Contact]                  │ │
│ └─────────────────────────────────────────────────┘ │
│             (splash $ boot mcei-tz_ al cargar)      │
├─────────────────────────────────────────────────────┤
│ Projects   ← tarjetas editoriales limpias,          │
│             hover: lift + sombra verde, badges tech│
├─────────────────────────────────────────────────────┤
│ Experience ← formato log: fecha VT323 izquierda,   │
│             borde-l izquierdo, hover → verde         │
├─────────────────────────────────────────────────────┤
│ Stack      ← títulos VT323 verdes con icono         │
│             (</> · Data · Infra · Practices)        │
├─────────────────────────────────────────────────────┤
│ Education  ← lista editorial con separadores        │
├─────────────────────────────────────────────────────┤
│ Achievements ← formato log (borde-l + fecha VT323)  │
├─────────────────────────────────────────────────────┤
│ Footer: identidad · disponibilidad · México ·        │
│         navegación · GitHub/Contacto/CV · © año     │
└─────────────────────────────────────────────────────┘
       (+ speed dial con anillo de progreso, esquina)
```

**Sin sección de contacto** en la home (2026-12-03): el contacto vive en el header (nav), el drawer, el hero (CTA) y el footer; la página `/contact` sigue existiendo.

## Jerarquía

- Un único `h1` por página: título typewriter con texto completo en `sr-only` para SEO y lectores.
- `h2` para cada sección (Audiowide, verde).
- `h3` para proyectos, roles, grupos de skills, formación y logros.
- Etiquetas técnicas con VT323.

## Interacción

- Typewriter del h1 al montar (instantáneo con reduced-motion).
- Cursor `_` VT323 parpadeando lento (1.2s) al final de la última línea.
- Secciones aparecen (fade + 1rem) al entrar al viewport.
- Barra de progreso de lectura fija arriba; speed dial abajo-derecha con anillo de scroll.
- Botones: hundimiento `scale(0.96)` al presionar + transiciones.
- Tarjetas: hover/touch con lift + sombra verde + borde verde + título a verde.

## Notas del prototipo

- El contenido es placeholder y se reemplaza en Fase 3.
- Textos de interfaz bilingües; prompts de terminal siempre en inglés.
- Avatar: 112px en móvil, 192/224 en tablet/desktop, dentro de un marco con fundido inferior.
