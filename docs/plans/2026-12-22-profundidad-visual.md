# Profundidad visual — plan de implementación

> **Para agentes:** usar superpowers:executing-plans. Pasos con casillas (`- [ ]`).

**Meta:** fondo del hero con parallax, vidrio en el menú, el retrato y el visor, botones con profundidad y un bento en
«Con qué trabajo».

**Spec:** `docs/superpowers/specs/2026-12-22-profundidad-visual-design.md`

## Restricciones globales

- Tokens de `globals.css`; el nuevo es `--brand-2` (`#3558d6` en claro y `#6aa5ff` en oscuro), expuesto como
  `--color-brand-2`.
- Español e inglés en todo texto nuevo.
- Sin emojis.
- `prefers-reduced-motion`: el parallax se queda quieto (hook `usePrefersReducedMotion`).
- En esta Mac no se corren `tsc`, build ni lint completo.

## Foco de revisión

1. **Contraste:** el texto de los botones primarios y de la ficha de vidrio cumple 4.5:1 en claro y oscuro.
2. **Sin `backdrop-filter`:** el menú y la ficha vuelven a un fondo sólido legible.
3. **Movimiento reducido:** las capas del hero no se mueven.
4. **Teclado:** el foco se ve en todos los botones nuevos.
5. **360 px:** el bento y la ficha del retrato no se desbordan.

### Tarea 1: clases de botón

- Crear `src/components/ui/action.ts` con `actionClass({ variant, size }): string` (cva). Variantes: `primary`,
  `secondary`, `band`. Tamaños: `md` (h-12) y `sm` (h-11).
- Agregar `--brand-2` en `:root` y en `.dark`, y `--color-brand-2` en `@theme inline`.
- Aplicarlo en:
  - `hero.tsx`;
  - `not-found.tsx`;
  - `projects/[slug]/page.tsx` (demo y código);
  - `featured-projects.tsx`;
  - `project-gallery.tsx`;
  - `contact-cta.tsx`.
- Verificar: ESLint de esos archivos sin errores.

### Tarea 2: vidrio

- `nav.tsx`: el `header` usa la clase nueva `vidrio-barra`, definida con `@utility` en `globals.css`, con respaldo
  `@supports`.
- `hero.tsx`: la ficha «Hoy en 1 to 1 AI» con la clase `vidrio`, encima de la esquina inferior izquierda del retrato.
- `project-viewer.tsx`: los tres botones usan `vidrio`.
- Verificar: ESLint, y en Chrome que la ficha y el menú se lean en claro y oscuro.

### Tarea 3: fondo del hero con parallax

- Crear `src/components/home/hero-backdrop.tsx` (`"use client"`): `HeroBackdrop({ children })`.
  - Usa `useScroll` sobre su propio contenedor (`offset: ["start start", "end start"]`).
  - Capas con `useTransform`: retícula de 0 a 40 px, líneas (`HeroLines` como hijo) de 0 a 70 px, luz azul de 0 a
    100 px y luz morada de 0 a 120 px.
  - Con `usePrefersReducedMotion()`, todas en 0.
- `hero.tsx`: reemplazar `<HeroLines />` por `<HeroBackdrop><HeroLines /></HeroBackdrop>`.
- Verificar: ESLint y Chrome (bajar despacio; claro y oscuro).

### Tarea 4: bento en «Con qué trabajo»

- `stack-strip.tsx`: retícula `lg:grid-cols-12`.
  - La tarjeta principal ocupa `lg:col-span-4 lg:row-span-2`.
  - Los cuatro grupos ocupan `lg:col-span-4`, con un ícono por grupo, en el mismo orden que `DAILY`.
  - «También he trabajado con» ocupa `lg:col-span-12`.
  - En tablet, `md:grid-cols-2`; la tarjeta principal y «También» ocupan las dos columnas.
- Verificar: ESLint y Chrome a 1440, 1024, 768 y 360 px.

### Tarea 5: verificación y PR

- `curl` con código 200 en `/`, `/en`, `/about`, `/projects` y dos proyectos, en los dos idiomas.
- `check.py`: solo los 4 fallos 404.
- Commit `feat(diseño): fondo con parallax, vidrio, botones con profundidad y bento en «Con qué trabajo»`.
- Push y PR a `Development` con título `Jal/feat/profundidad-visual`, sin atribución, sin reviewer y con los comandos
  para el reviewer.
