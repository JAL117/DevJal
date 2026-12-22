# Proyectos destacados: rediseño de la sección de proyectos

Fecha: 2026-12-22. Rama: `jal/feat/proyectos-destacados`, apilada sobre `jal/feat/portafolio-mas-proyectos` (PR #17).

## Intención

El portafolio es para que una empresa vea rápido lo mejor de JAL y entienda qué hizo él en cada proyecto. Hoy los 8
proyectos personales usan el mismo bloque (año, título, párrafo y una fila de capturas), la portada repite la lista
completa, el rol y las tecnologías no se ven sin entrar, el trabajo actual (1 to 1 AI) queda al final como una fila de
texto, y en la página de cada proyecto la primera pantalla es solo texto y la historia queda debajo de la galería.

## Metas

- Jerarquía: lo mejor primero y en grande; el resto, fácil de recorrer.
- Que en la lista se vean el rol, las tecnologías principales y una imagen de cada proyecto.
- Que la página de cada proyecto muestre el producto en la primera pantalla y cuente la historia antes de la galería.
- Animaciones con intención: que conecten la tarjeta con su página y que respondan a lo que hace la persona.

## Fuera de alcance

- Los textos de los proyectos (resúmenes, secciones, highlights) y las capturas no cambian.
- Las demás secciones de la portada (hero, sobre mí, experiencia, tecnologías, contacto) no cambian.
- El visor de capturas (`Lightbox`) se queda como está.
- Sin filtros ni buscador de proyectos.

## Lo que lo haría fracasar aunque funcione

- Que la página cargue o se sienta más lenta (imágenes pesadas arriba del pliegue, animaciones que traban el scroll).
- Movimiento que estorba la lectura: animaciones que se repiten solas en las listas, todo apareciendo con fade al
  hacer scroll.
- Que se vea bien solo en modo oscuro o solo en escritorio.
- Que pierda honestidad: la nota de que las capturas usan datos de ejemplo sigue visible.

## Restricciones

- Sistema de diseño actual: Archivo, los tokens de `globals.css` (morado `--brand` para proyectos y enlaces, azul
  `--electric` para el trabajo y lo activo), modo claro y oscuro, español e inglés.
- Next.js 16 con `experimental.viewTransition` ya activo; `<ViewTransition>` de React ya se usa en los títulos.
- Sin emojis; íconos de `lucide-react`.
- `prefers-reduced-motion`: sin desplazamientos ni animaciones automáticas.

## Enfoques considerados

- **A. Destacados primero y luego el resto (elegido).** Tres proyectos en grande y el resto en tarjetas chicas.
  Da jerarquía y acorta la página; la fila de capturas en movimiento sale de la lista y las capturas siguen completas en
  cada página.
- **B. El mismo formato, más pulido.** Se agregan rol y tecnologías y la portada muestra 3. Es el cambio más chico,
  pero sigue siendo el mismo bloque repetido 8 veces.
- **C. Cuadrícula pareja con filtros.** La más fácil de recorrer, pero pone a KairoLink al nivel de CVM.

JAL eligió A («dale con tu recomendación, con buen UI/UX y animaciones»).

## Diseño

### Principios de distribución

Salen de estudios de cómo se recorre una página; cada uno se vuelve una regla concreta para este cambio.

- **Se escanea por el borde izquierdo y los títulos** (patrón en F y «pastel de capas», eyetracking de
  [NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/),
  [patrones de escaneo](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)). Regla: texto alineado a
  la izquierda, nunca centrado en bloques; cada tarjeta empieza con lo que informa (nombre del proyecto y rol) y su
  texto siempre va en el mismo lugar (abajo a la izquierda), para que el ojo lo encuentre igual en todas.
- **Los reclutadores leen títulos y frases cortas, y castigan el desorden** (estudio de eyetracking de
  [Ladders, 2018](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf); lo publicó una bolsa de
  trabajo y no tiene réplica independiente, así que se toma como orientación). Regla: en cada tarjeta, título, rol y una
  sola frase; datos como «dato y valor»; de 3 a 5 tecnologías, no la lista completa; espacio en blanco generoso.
- **El tamaño marca la importancia** ([jerarquía visual, NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)).
  Regla: tres escalas y solo tres: grande (1 to 1 AI y destacados), mediana (portada del sitio) y chica (más
  proyectos). Un solo punto focal por bloque: la imagen.
- **La cercanía agrupa** ([proximidad, NN/g](https://www.nngroup.com/articles/gestalt-proximity/)). Regla: el espacio
  dentro de un grupo es claramente menor que entre grupos, al menos el triple. Escala: 4 a 8 px entre título y rol,
  16 a 24 px dentro de una tarjeta, 24 a 32 px entre tarjetas, 96 a 128 px entre secciones. Un título queda más
  cerca de su contenido que de la sección anterior.
- **Un borde agrupa más fuerte que la cercanía, pero abusar de él estorba**
  ([región común](https://www.nngroup.com/articles/common-region/), [tarjetas](https://www.nngroup.com/articles/cards-component/),
  NN/g). Regla: en el mosaico todas las tarjetas llevan caja, porque son para explorar y la caja define cada celda; dentro
  de la página de un proyecto no se agregan cajas, ahí la cercanía basta.
- **Lo que se parece se lee como conjunto.** Regla: todas las tarjetas con la misma estructura y las mismas
  etiquetas; solo cambia el tamaño.
- **Lo bonito se percibe más fácil de usar, pero no tapa problemas grandes**
  ([efecto estética-usabilidad, NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/)). Regla: el pulido
  visual no sustituye lo básico: la tarjeta completa es el enlace, el foco de teclado se ve y nada importante depende del
  cursor.
- **Retícula.** 12 columnas, con anchos de 8 y 4, 7 y 5, y 4, 4 y 4 que se alternan (ver el mosaico); líneas de texto
  de 65 caracteres como máximo.
- **Ancho del sitio: 1440 px.** JAL lo pidió el 2026-12-22 al ver franjas vacías a los lados en pantallas anchas. El
  cambio aplica al sitio entero (menú, pie y todas las páginas) con un solo valor, `--container-site: 90rem`
  (`max-w-site`), para que las orillas sigan alineadas. Debe adaptarse en todos los anchos, de 360 a 1920 px,
  incluido el navegador al 110 % de zoom.

### Datos (`src/data/projects.ts`)

- Campo nuevo opcional `cover?: readonly string[]`: los `id` de 1 a 3 vistas para la portada; la primera va al frente.
  Sin `cover`, la portada usa las dos primeras vistas.
- `featured` (ya existe y hoy no se usa) decide qué proyectos van en grande: KairoLink, CACEI y PharmaOptiGen.
- Portadas propuestas:

  | Proyecto | `cover` |
  |---|---|
  | KairoLink | `intervenciones` (web) al frente y `riesgo` (app) encima, en la esquina |
  | CACEI | `dashboard`, `calificaciones`, `docente` |
  | PharmaOptiGen | `resultados`, `demanda`, `principal` |
  | Los demás | sus dos primeras vistas |

### Componente nuevo: la pila de pantallas (`ProjectCover`)

La portada de cada proyecto es una pila: la vista del frente y, detrás, hasta dos más, desplazadas hacia arriba y a la
derecha y un poco más chicas. Si una vista es de teléfono, va encima de la esquina inferior derecha de la vista web en
lugar de detrás. Se usa en tres tamaños: grande (destacados y la cabecera de cada proyecto), mediano (portada del sitio)
y chico (tarjetas, solo la vista del frente).

### Portada del sitio (`FeaturedProjects`)

```
Mis proyectos
┌──────────────────────────────┐ ┌───────────────────┐
│                              │ │  pila de CACEI    │
│     pila de KairoLink        │ │  2025  CACEI      │
│                              │ └───────────────────┘
│  2025                        │ ┌───────────────────┐
│  KairoLink                   │ │  pila de Pharma   │
│  Líder de proyecto, web y app│ │  2025  Pharma…    │
└──────────────────────────────┘ └───────────────────┘
Ver los 10 proyectos
```

- Solo los 3 destacados: KairoLink ocupa dos filas a la izquierda y los otros dos se apilan a la derecha. En móvil, una
  columna.
- Cada tarjeta es un enlace completo a su proyecto, con la misma tarjeta del mosaico de `/projects`.
- Debajo, el enlace «Ver los 10 proyectos» (el número sale de los datos) y la nota de las capturas.

### Página `/projects`: mosaico

JAL pidió (2026-12-22, a mitad de la implementación) que en computadora no sea una lista lineal: una cuadrícula con
tarjetas grandes y chicas, a la izquierda y a la derecha, para ver varios proyectos en una pantalla. Esta sección
reemplaza las filas de destacados del primer borrador.

```
Mis proyectos
intro

┌──────────── 8 ─────────────┐ ┌──── 4 ─────┐
│ 1 to 1 AI (escena animada) │ │ Neurotry   │   fila 1: trabajo
└────────────────────────────┘ └────────────┘
┌──── 5 ─────┐ ┌────────── 7 ──────────────┐
│ CACEI      │ │                           │
└────────────┘ │  KairoLink (pila grande)  │   filas 2 y 3: destacados
┌────────────┐ │                           │
│ PharmaOpti │ │                           │
└────────────┘ └───────────────────────────┘
┌─── 4 ───┐ ┌─── 4 ───┐ ┌─── 4 ───┐
│ PawCure │ │Asistente│ │PowerWatch│          fila 4: tres iguales
└─────────┘ └─────────┘ └──────────┘
┌────────── 7 ──────────┐ ┌──── 5 ─────┐
│ Ardon                 │ │ CVM        │   fila 5
└───────────────────────┘ └────────────┘

nota de las capturas
```

- **Retícula de 12 columnas con ritmo alternado:** grande a la izquierda, grande a la derecha, tres iguales, grande a la
  izquierda. Así el ojo zigzaguea por la página en lugar de bajar en línea recta, y en una pantalla de laptop caben dos
  filas.
- **Una sola anatomía de tarjeta** (caja con borde y esquinas redondeadas): arriba la imagen, que crece para que todas
  las tarjetas de una fila midan lo mismo; abajo el texto, alineado a la izquierda: etiqueta «En mi trabajo» si aplica,
  año, título, rol, resumen en 2 líneas y 3 tecnologías. Cambia el tamaño, no la estructura.
- **Imagen según importancia:** los destacados llevan la pila; los demás, una sola pantalla que cambia a la segunda con
  el cursor; 1 to 1 AI lleva la escena «Vende por WhatsApp» de su maqueta, a escala; se reproduce una vez al entrar en
  pantalla y se queda en su último paso (con movimiento reducido, directo el último paso).
- **KairoLink**, la tarjeta más grande, ocupa dos filas y además muestra sus 3 highlights y 5 tecnologías.
- **Tablet:** 2 columnas; 1 to 1 AI y KairoLink ocupan las dos. **Móvil:** una columna, en el mismo orden.
- La sección «En mi trabajo» de abajo desaparece: 1 to 1 AI y Neurotry abren el mosaico con su etiqueta en azul.

### Página de cada proyecto (`/projects/[slug]`)

Orden nuevo:

1. «Todos los proyectos», nombre, titular y entrada (como hoy).
2. **La pila grande del proyecto**, a todo el ancho del contenido. Cada vista de la pila abre el visor en esa pantalla,
   con todas las del proyecto, igual que la galería (el visor se comparte entre la pila y la galería). En 1 to 1 AI, en
   su lugar va la maqueta completa (`ProductDemo`), que hoy está más abajo; se queda como está, con su reproducción
   continua y su botón de pausa, porque es una demo que la persona vino a ver.
3. Los datos (año, rol, highlights, tecnologías) y los botones: «Probar la demo» (nuevo, solo si hay `links.demo`; hoy
   solo el Asistente de Ventas) y «Ver el código en GitHub».
4. **Las dos primeras secciones** del texto (en la mayoría, «Contexto» y «Mi parte»).
5. **Pantallas**: la galería con un título nuevo. Muestra al principio una fila de cada tipo (hasta 4 de teléfono y
   hasta 2 web) y el botón «Ver las otras N pantallas» abre el resto. En 1 to 1 AI, aquí va «Cómo funciona».
6. El resto de las secciones.
7. **Siguiente proyecto**: tarjeta con la vista del frente del siguiente proyecto, además de su nombre.

### Animaciones

1. **La portada viaja.** Al abrir un proyecto desde cualquier tarjeta (portada del sitio, `/projects`, «Siguiente
   proyecto»), la vista del frente se transforma en la pila grande de su página. Al volver, con el botón Atrás del
   navegador o con «Todos los proyectos», hace el camino inverso si la tarjeta de destino existe en esa página (la guía
   de Next 16 confirma que la transformación compartida también corre en el Atrás del navegador). «Todos los
   proyectos» sigue llevando a `/projects`; no se agrega lógica para regresar al punto de origen. Usa
   `<ViewTransition name="portada-<slug>" share="morph">`, igual que el título hoy.
2. **La pila se reparte.** Cuando una pila entra en pantalla por primera vez, las vistas de atrás salen de detrás de
   la del frente hacia su lugar. Al pasar el cursor o enfocar con teclado, se abren un poco más y la del frente sube
   unos píxeles.
3. **Tarjetas chicas.** Al pasar el cursor o enfocar, la imagen cambia a la segunda vista del proyecto con un fundido, y
   el título se subraya en azul, como en las listas actuales. Las tarjetas no llevan fundido de entrada: la portada que
   regresa de la página de un proyecto tiene que caer en una tarjeta ya visible.
4. **Galería.** «Ver las otras N pantallas» abre el resto con una animación de altura y las nuevas aparecen en cascada.
5. **Maqueta de 1 to 1 AI** en `/projects`: se reproduce una vez, como se describe arriba.

Con `prefers-reduced-motion`: no hay desplazamientos, reparto, cascada ni reproducción; la transformación entre páginas
es instantánea (la regla de `globals.css` ya lo hace).

### Accesibilidad y rendimiento

- Cada tarjeta es un solo enlace con su título como texto; las imágenes dentro de una tarjeta van con `alt=""` porque el
  título ya la nombra. En la pila grande de la página, cada vista conserva su `alt`.
- El foco de teclado se ve y dispara lo mismo que el cursor.
- `next/image` con `sizes` según el tamaño; la pila grande de la página de proyecto carga con prioridad porque está
  arriba del pliegue; en las listas, carga diferida.
- Funciona en claro y oscuro, de 360 px a escritorio.

### Lo que deja de usarse

`ProjectShowcase`, `ProjectList`, la variante `strip` de `ProjectGallery` y las clases `.tira` y `.captura` de
`globals.css` quedan sin uso y se borran en este mismo cambio (JAL lo aprobó el 2026-12-22).

### Textos nuevos (español / inglés)

- «Ver los {n} proyectos» / «See all {n} projects»
- «En mi trabajo» / «At work» (ya existe en `/projects`)
- «Pantallas» / «Screens»
- «Ver las otras {n} pantallas» / «See the other {n} screens»
- «Probar la demo» / «Try the demo»
- Bajo la escena de 1 to 1 AI en `/projects`: «Maqueta hecha para este portafolio, con datos inventados.» / «Mock-up
  made for this portfolio, with made-up data.»

## Lo que decide quien lo construye

- Las medidas exactas de la pila (desplazamientos, escalas, sombras) y de las tarjetas, dentro de los tokens actuales.
- Cómo escalar la escena de la maqueta de 1 to 1 AI para la tarjeta sin que salte el layout.
- Las curvas y duraciones de las animaciones (base: `--ease-smooth` y 0.45 s, como las transiciones actuales).

## Cómo se verifica

- ESLint solo sobre los archivos tocados.
- `curl` con respuesta 200 en `/`, `/en`, `/projects`, `/en/projects` y las 10 páginas de proyecto en los dos idiomas.
- El chequeo de idiomas (`check.py`): solo los 4 fallos conocidos de las páginas 404.
- Revisión visual en Chrome: escritorio y móvil, claro y oscuro, y la transformación de la portada al abrir y volver.
- No se corren `tsc`, el build ni el lint completo en la Mac; el PR se lo pide al reviewer y el build lo hace Vercel.
