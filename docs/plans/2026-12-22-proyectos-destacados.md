# Proyectos destacados — plan de implementación

> **Para agentes:** usar superpowers:executing-plans para implementarlo tarea por tarea. Los pasos usan casillas
> (`- [ ]`).

**Meta:** convertir la sección de proyectos en un mosaico de tarjetas grandes y chicas, con portadas en pila que viajan
a la página de cada proyecto.

**Arquitectura:** los datos ganan `cover` y dos funciones de selección. Un componente cliente `ProjectCover` dibuja la
portada (pila o cambio de imagen) y envuelve la vista del frente en `<ViewTransition>`. El visor de capturas sale de
`ProjectGallery` a un proveedor `ProjectViewer` para que la pila de la cabecera y la galería lo compartan.

**Stack:** Next.js 16.2 (App Router, `experimental.viewTransition`), React 19.2, Tailwind v4, framer-motion 12,
lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-22-proyectos-destacados-design.md`

## Restricciones globales

- Tokens de `globals.css`: `--brand` (morado) para proyectos y enlaces, `--electric` (azul) para trabajo y lo activo.
- Español e inglés en todo texto nuevo; los textos van en un objeto `TEXT` por componente, como en el resto del repo.
- Sin emojis; íconos de `lucide-react`.
- `next/image`: usar `preload` (Next 16 deprecó `priority`).
- `prefers-reduced-motion`: sin desplazamientos, reparto, cascada ni reproducción automática.
- Retícula de 12 columnas dentro de `max-w-site` (1440 px, todo el sitio); espacios según «Principios de distribución»
  del spec.
- En esta Mac no se corren `tsc`, build ni lint completo. Verificación: ESLint de los archivos tocados, `curl`,
  `check.py` y revisión en Chrome.

## Foco de revisión

1. **Proyecto sin vistas (1 to 1 AI)** como «siguiente proyecto» o en las funciones de portada: no truena; la tarjeta
   va sin imagen. Se prueba en la tarea 5 abriendo `/projects/pharmaoptigen` (su siguiente es 1 to 1 AI).
2. **Un `id` de portada que no existe**: falla fuerte en desarrollo, no se ve una portada vacía. Tarea 1.
3. **Movimiento reducido**: todo queda quieto y la escena de 1 to 1 AI muestra su último paso. Tarea 6, con la
   emulación de `prefers-reduced-motion`.
4. **Teclado**: el foco en una tarjeta dispara lo mismo que el cursor; al abrir «Ver las otras N pantallas», el foco
   pasa a la primera pantalla nueva. Tareas 3 y 2.
5. **Modo claro y 360 px de ancho**: la pila y la vista de teléfono encima no se salen del contenedor. Tarea 6.

---

### Tarea 1: datos de portada y selección de proyectos

**Archivos:**
- Modificar: `src/data/projects.ts` (tipo `Project`, entradas de `kairolink`, `cacei`, `pharmaoptigen`, funciones al
  final)

**Interfaces:**
- Produce:
  - `Project.cover?: readonly string[]` — `id` de vistas, la primera al frente.
  - `getFeaturedProjects(lang: Locale): readonly Project[]` — `featured === true`, en el orden de los datos.
  - `getMoreProjects(lang: Locale): readonly Project[]` — `!featured && !productDemo`, en el orden de los datos.
  - `getCoverViews(project: Project): readonly ProjectView[]` — vistas de `cover`, o `views.slice(0, 2)` sin `cover`, o
    `[]` sin vistas. Lanza `Error("Vista de portada desconocida: <slug>/<id>")` si un `id` no existe.

- [ ] **Paso 1:** agregar `cover` al tipo con su comentario, y los valores: kairolink
  `["intervenciones", "riesgo"]`, cacei `["dashboard", "calificaciones", "docente"]`, pharmaoptigen
  `["resultados", "demanda", "principal"]`.
- [ ] **Paso 2:** agregar las tres funciones. `getPersonalProjects` y `getJobProjects` se quedan hasta la tarea 6.
- [ ] **Paso 3:** verificar con un script temporal en el scratchpad que lee `projects.ts`, y que cada `id` de `cover`
  existe en las vistas de su proyecto. Resultado esperado: `ok`.

### Tarea 2: visor compartido y galería que se abre

**Archivos:**
- Crear: `src/components/projects/project-viewer.tsx`
- Modificar: `src/components/projects/project-gallery.tsx` (se queda solo la cuadrícula)
- Modificar: `src/components/projects/view-content.tsx`

**Interfaces:**
- Produce:
  - `project-viewer.tsx` (`"use client"`): `export type GalleryItem` (se mueve aquí sin cambios);
    `ProjectViewer({ items, project, children }: { items: readonly GalleryItem[]; project: string; children:
    ReactNode })` monta `Lightbox` una vez; `useProjectViewer(): { open(id: string): void } | null`. `Lightbox` se
    mueve tal cual.
  - `ProjectGallery({ items }: { items: readonly GalleryItem[] })`: abre con `useProjectViewer()`. Cerrada muestra
    `tall.slice(0, 4)` y `wide.slice(0, 2)`; si quedan ocultas, el botón «Ver las otras {n} pantallas» / «See the
    other {n} screens». Al abrir: animación de altura, las nuevas en cascada y el foco a la primera nueva.
  - `view-content.tsx`: `export type CoverLayer = { id: string; ratio: number; tall: boolean; node: ReactNode }` y
    `coverLayers(project: Project, sizes: string, preload?: boolean): CoverLayer[]` sobre `getCoverViews`.
    `ViewContent` acepta `preload`.

- [ ] **Paso 1:** crear `project-viewer.tsx` y mover `Lightbox`, `GalleryItem`, `isTall` y los textos del visor.
- [ ] **Paso 2:** reescribir `project-gallery.tsx` sin `Strip` ni la prop `layout`, con el estado de abierta o
  cerrada.
- [ ] **Paso 3:** agregar `CoverLayer` y `coverLayers` a `view-content.tsx`.
- [ ] **Paso 4:** `pnpm exec eslint src/components/projects/project-viewer.tsx
  src/components/projects/project-gallery.tsx src/components/projects/view-content.tsx`. Resultado esperado: sin
  errores. (Las páginas siguen importando lo viejo hasta la tarea 5; no se prueban todavía.)

### Tarea 3: `ProjectCover`

**Archivos:**
- Crear: `src/components/projects/project-cover.tsx` (`"use client"`)
- Modificar: `src/app/globals.css` (curva de la transformación compartida, solo si hace falta)

**Interfaces:**
- Consume: `CoverLayer` (tarea 2), `useProjectViewer` (tarea 2).
- Produce: `ProjectCover({ slug, layers, variant, zoomable, className }: { slug: string; layers: readonly
  CoverLayer[]; variant: "stack" | "swap"; zoomable?: boolean; className?: string })`. Devuelve `null` sin capas.

- [ ] **Paso 1:** `stack`. La vista del frente va en el flujo; las vistas web de atrás van arriba y a la derecha, más
  chicas; la de teléfono va encima de la esquina inferior derecha. El reparto se hace una vez, al entrar en pantalla:
  un `motion.div` exterior. La apertura se hace con `group-hover` y `group-focus-visible` de la tarjeta, en un `div`
  interior con CSS, para no mezclarse con framer. Con `zoomable`, cada capa es un `button` que llama `open(id)`, con
  `aria-label` «Ampliar: {título}» y `cursor-zoom-in`.
- [ ] **Paso 2:** `swap`. Marco 16:10 con `overflow-hidden`; la segunda capa encima, con `opacity-0` que pasa a
  `opacity-100` con `group-hover` y `group-focus-visible`.
- [ ] **Paso 3:** envolver la vista del frente en `<ViewTransition name={`portada-${slug}`} share="morph">`.
- [ ] **Paso 4:** ESLint del archivo. Resultado esperado: sin errores.

### Tarea 4: tarjeta del mosaico y escena de 1 to 1 AI

**Archivos:**
- Crear: `src/components/projects/project-card.tsx` (servidor)
- Crear: `src/components/one-to-one/scene-teaser.tsx` (`"use client"`)

**Interfaces:**
- Consume: `ProjectCover`, `coverLayers`, `localeHref`.
- Produce:
  - `TechChips({ items }: { items: readonly string[] })`: etiquetas con borde redondeado.
  - `ProjectCard({ project, lang, lead, className, mediaClassName }: { project: Project; lang: Locale; lead?: boolean;
    className?: string; mediaClassName?: string })`. Es un `Link` completo con `group`, caja (`rounded-2xl border
    bg-card`) y `flex flex-col`.
    - Arriba, la imagen, que crece (`flex-1`, mínimo por `mediaClassName`): con `productDemo`, `SceneTeaser`; con
      `featured`, `ProjectCover` `stack` centrada con margen; si no, `ProjectCover` `swap` llenando el área.
    - Abajo, el texto: «En mi trabajo» / «At work» en azul si `fromJob`, año, título (con su `ViewTransition`
      `proyecto-<slug>`), rol, resumen (`line-clamp-2`, completo si `lead`) y `TechChips` (5 si `lead`, 3 si no).
      Con `lead`, también los `highlights` como `dl`. Con `productDemo`, la nota «Maqueta hecha para este portafolio,
      con datos inventados.» / «Mock-up made for this portfolio, with made-up data.»
  - `NextProjectCard({ project, lang })`: «Siguiente proyecto» y el título, con `swap` a la derecha; sin capas, solo el
    texto.
  - `SceneTeaser()`: `SaleScene` en un marco `@container` absoluto que llena el área, con los colores `p-*` de
    `ProductDemo`. Avanza por `SALE_STEPS` una vez, cuando el 35 % está en pantalla (`useInView` con `once`), y se
    queda en el último paso; con movimiento reducido empieza en el último paso. Lleva su propio `LayoutGroup
    id="teaser"`, `role="img"` y `aria-label`.

- [ ] **Paso 1:** `project-card.tsx` con `TechChips`, `ProjectCard` y `NextProjectCard`.
- [ ] **Paso 2:** `scene-teaser.tsx`.
- [ ] **Paso 3:** ESLint de los dos archivos. Resultado esperado: sin errores.

### Tarea 5: páginas

**Archivos:**
- Modificar: `src/components/home/featured-projects.tsx`
- Modificar: `src/app/[lang]/projects/page.tsx`
- Modificar: `src/app/[lang]/projects/[slug]/page.tsx`

**Interfaces:**
- Consume: todo lo anterior.

- [ ] **Paso 1:** `FeaturedProjects`: mosaico `lg:grid-cols-12` con `grid-flow-row-dense`. KairoLink va `lg:col-span-7
  lg:row-span-2` con `lead`, y CACEI y PharmaOptiGen `lg:col-span-5`. Debajo, «Ver los {n} proyectos» / «See all {n}
  projects» con `ArrowRight` (n = `getProjects(lang).length`) y `PROJECTS_NOTE`.
- [ ] **Paso 2:** `/projects`: título e introducción como hoy y un solo mosaico (`md:grid-cols-2 lg:grid-cols-12
  grid-flow-row-dense`), con estos lugares en `lg`. El orden del HTML es el de la lista; los lugares los pone una tabla
  `PLACEMENT` por `slug`.

  | slug | lg | md |
  |---|---|---|
  | `1to1-ai` | `col-span-8` | `col-span-2` |
  | `neurotry` | `col-span-4` | 1 |
  | `kairolink` (`lead`) | `col-span-7 col-start-6 row-span-2` | `col-span-2` |
  | `cacei`, `pharmaoptigen` | `col-span-5 col-start-1` | 1 |
  | `pawcure`, `asistente-ventas`, `powerwatch` | `col-span-4` | 1 |
  | `ardon` | `col-span-7` | 1 |
  | `cvm` | `col-span-5` | 1 |

  Orden: 1 to 1 AI y Neurotry, luego `getFeaturedProjects` y luego el resto de `getMoreProjects`. Sin fundido de
  entrada (ver spec, «Animaciones»). Al final, `PROJECTS_NOTE`. Se quita la sección «En mi trabajo» de abajo.
- [ ] **Paso 3:** página del proyecto en el orden del spec.
  - Envolver en `ProjectViewer` cuando hay vistas.
  - Cabecera: `ProductDemo`, o `ProjectCover` `stack` `zoomable` con `coverLayers(project, { sizes: "(min-width:
    1200px) 1152px, 92vw", preload: true })`.
  - El botón «Probar la demo» / «Try the demo» si hay `links.demo`, con `target="_blank"`.
  - Después: `sections.slice(0, 2)`; «Pantallas» / «Screens» con `ProjectGallery` y la nota (o «Cómo funciona» en 1
    to 1 AI); `sections.slice(2)` y `NextProjectCard`.
- [ ] **Paso 4:** ESLint de los tres archivos y `curl` con código 200 en `/`, `/en`, `/projects`, `/en/projects` y
  `/projects/<slug>` y `/en/projects/<slug>` de los 10 proyectos. Resultado esperado: todas 200.
- [ ] **Paso 5:** commit `feat(proyectos): mosaico de proyectos y portadas que viajan a cada proyecto`, stageando por
  lista de archivos.

### Tarea 6: limpieza y verificación

**Archivos:**
- Borrar: `src/components/projects/project-showcase.tsx`, `src/components/projects/project-list.tsx`
- Modificar: `src/app/globals.css` (borrar `.tira` y `.captura` con sus comentarios)
- Modificar: `src/data/projects.ts` (borrar `getPersonalProjects` y `getJobProjects` si `git grep` ya no los encuentra)

- [ ] **Paso 1:** `git grep -n "ProjectShowcase\|ProjectList\|getPersonalProjects\|getJobProjects\|tira\b\|captura\""`
  antes y después de borrar. Resultado esperado después: sin resultados en `src/`.
- [ ] **Paso 2:** `check.py` del scratchpad. Resultado esperado: solo los 4 fallos conocidos de las páginas 404.
- [ ] **Paso 3:** Chrome. Escritorio a 1440 px y móvil a 390 y 360 px, en claro y oscuro, de portada, `/projects`,
  KairoLink, el Asistente (botón de demo) y PharmaOptiGen (siguiente: 1 to 1 AI). Revisar que la portada viaje al
  abrir y con Atrás, y con `prefers-reduced-motion` emulado.
- [ ] **Paso 4:** commit `refactor(proyectos): se borran la lista y la fila de capturas que quedaron sin uso`.
- [ ] **Paso 5:** push y PR apilado sobre `jal/feat/portafolio-mas-proyectos`, con título
  `Jal/feat/proyectos-destacados`. La descripción va en español, dice qué se probó y qué no, y pide al reviewer
  `pnpm install`, `pnpm lint` y `pnpm build`. Sin atribución, verificado antes y después. Sin reviewer asignado:
  preguntarle a JAL.
