# Profundidad visual: fondo con parallax, vidrio, botones y un bento más

Fecha: 2026-12-22. Rama: `jal/feat/profundidad-visual`, sobre `Development`.

## Intención

JAL pidió (2026-12-22) un portafolio más llamativo con cuatro ideas: bento grid, glassmorphism, botones con
neumorfismo y un fondo con parallax. Se aprobó la recomendación «profundidad con medida»: dar profundidad sin perder
contraste ni legibilidad, que es lo que primero juzga un reclutador.

## Decisiones

- **Sin neumorfismo.** Sus sombras suaves confunden el botón con el fondo y casi nunca llegan al contraste de 3:1 que
  WCAG pide para controles. Los botones ganan profundidad por otro camino (abajo).
- **Vidrio solo donde hay algo detrás que desenfocar** (NN/g advierte que, mal usado, baja el contraste y distrae). El
  texto largo nunca va sobre vidrio.
- **Parallax en un solo lugar, el hero de la portada**, y nunca en el texto. Con `prefers-reduced-motion` no se mueve
  (WCAG 2.3.3).
- **Un bento más**, en «Con qué trabajo» de la portada; el resto del sitio no se vuelve cajas.

## Diseño

### 1. Fondo del hero con parallax

- Tres capas detrás del texto, que se desplazan a distinta velocidad mientras el hero sale de pantalla:
  - una retícula tenue, la más lejana y la más lenta;
  - las líneas que ya existen (`HeroLines`), a velocidad media;
  - dos luces difusas de la marca, morado a la derecha (detrás del retrato) y azul a la izquierda, las más cercanas.
- El desplazamiento máximo es de unos 120 px y la retícula se desvanece hacia las orillas.
- En modo claro las luces bajan de intensidad.
- Con movimiento reducido, las capas se quedan quietas.

### 2. Vidrio

- **Menú fijo:** fondo translúcido con desenfoque y saturación. Sin soporte de `backdrop-filter`, vuelve al fondo
  sólido.
- **Retrato del hero:** una ficha de vidrio que se encima en la esquina inferior de la foto, con «Hoy en 1 to 1 AI» y
  «Agentes de IA para WhatsApp» (en inglés, «Now at 1 to 1 AI» y «AI agents for WhatsApp»). El dato sale del texto
  actual del hero.
- **Visor de capturas:** los botones de cerrar, anterior y siguiente pasan de sólidos a vidrio.
- El texto sobre vidrio cumple 4.5:1 (el vidrio deja ver de 70 a 80 % del fondo de la tarjeta).

### 3. Botones

Un solo juego de clases (`actionClass` en `src/components/ui/action.ts`) para todos los botones-enlace:

- **Primario:** degradado de `--brand` a `--brand-2`, con un brillo interior arriba, una sombra de color al pasar el
  cursor y un leve hundimiento al presionar. `--brand-2` es `#3558d6` en claro (texto blanco a 5.97:1) y `#6aa5ff` en
  oscuro (texto `#0f0b26` a 7.7:1).
- **Secundario:** borde y fondo de tarjeta, brillo interior, borde morado al pasar el cursor y el mismo hundimiento.
- **Secundario sobre la franja de contacto:** igual, con los colores de la franja.
- Foco de teclado visible en todos.
- Se aplica en el hero, la página 404, la página de cada proyecto (demo y código), el enlace «Ver los N proyectos»,
  «Ver las otras N pantallas» y la franja de contacto.

### 4. Bento en «Con qué trabajo»

```
┌──────── 4 ────────┐ ┌──── 4 ────┐ ┌──── 4 ────┐
│ Con qué trabajo   │ │ Interfaz  │ │ Datos y   │
│ (texto)           │ └───────────┘ │ servidor  │
│ logos             │ ┌───────────┐ └───────────┘
│                   │ │ IA        │ ┌───────────┐
│                   │ └───────────┘ │ Mensajería│
└───────────────────┘               └───────────┘
┌──────────────────── 12 ─────────────────────────┐
│ También he trabajado con: lenguajes, frontend, pruebas │
└─────────────────────────────────────────────────┘
```

- La tarjeta principal (título, frase y logos) ocupa dos filas.
- Los cuatro grupos de todos los días van en tarjetas, cada uno con un ícono de `lucide-react`: `PanelsTopLeft`,
  `Database`, `Sparkles` y `MessagesSquare`.
- «También he trabajado con» va a lo ancho.
- Los textos no cambian. En tablet van 2 columnas; en móvil, una.

## Fuera de alcance

- Neumorfismo, vidrio en tarjetas de texto y parallax fuera del hero.
- Cambios de textos, salvo la ficha del retrato.

## Cómo se verifica

- ESLint de los archivos tocados.
- `curl` con código 200 en las rutas principales, en los dos idiomas.
- El chequeo de idiomas: solo los 4 fallos 404 conocidos.
- Chrome:
  - claro y oscuro, de 360 a 1920 px;
  - el parallax al bajar;
  - el menú de vidrio sobre el contenido;
  - los botones con cursor, al presionar y con el teclado.
- No se corren `tsc`, el build ni el lint completo en la Mac; el PR se los pide al reviewer.
