export type ProjectStatus = "live" | "archived" | "private";

/** Pantallas recreadas en `components/screens`. */
export type ScreenId =
  | "kairolink-login"
  | "kairolink-riesgo"
  | "kairolink-tipo"
  | "kairolink-lista"
  | "kairolink-casos"
  | "kairolink-nuevo"
  | "kairolink-perfil"
  | "pharmaoptigen-main"
  | "pharmaoptigen-running"
  | "pharmaoptigen-results"
  | "pharmaoptigen-results-end";

type ViewContent =
  | { image: { src: string; width: number; height: number; alt: string } }
  | { screen: ScreenId };

/** Una vista del proyecto. `note` dice de dónde salió la imagen. */
export type ProjectView = {
  id: string;
  title: string;
  caption: string;
  note: string;
} & ViewContent;

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  stack: readonly string[];
  tags: readonly string[];
  status: ProjectStatus;
  featured: boolean;
  /** Hecho en un empleo: va en Experiencia, no entre los proyectos. */
  fromJob?: boolean;
  views?: readonly ProjectView[];
  viewsNote?: string;
  /** Muestra el mock-up animado del producto al inicio del caso. */
  productDemo?: boolean;
  links?: {
    demo?: string;
    repo?: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lede: string;
  };
  sections: readonly {
    title: string;
    body: readonly string[];
  }[];
  highlights?: readonly {
    label: string;
    value: string;
  }[];
};

const CAPTURE_NOTE = "Captura del sistema con datos de ejemplo.";
const APP_NOTE =
  "Recreada a partir del código de la app en Flutter, con datos de ejemplo.";
const WINDOW_NOTE = "Ventana recreada a partir del código.";
const OUTPUT_NOTE =
  "Ventana recreada a partir del código. Los datos son la salida real del algoritmo con los archivos del proyecto.";
const CHART_NOTE =
  "Gráfica generada por el programa con los archivos del proyecto.";

export const projects: readonly Project[] = [
  {
    slug: "kairolink",
    title: "KairoLink",
    summary:
      "Web, app móvil y un modelo que detecta a los estudiantes en riesgo de dejar la escuela a partir de 9 indicadores académicos.",
    year: "2025",
    role: "Full-stack developer & ML",
    stack: [
      "React 19",
      "Vite",
      "Material UI",
      "Flutter",
      "Firebase",
      "Python",
      "scikit-learn",
      "Flask",
      "pandas",
      "Axios",
      "Recharts",
    ],
    tags: ["EdTech", "ML aplicado", "Cross-platform"],
    status: "private",
    featured: true,
    views: [
      {
        id: "riesgo",
        title: "Alumnos en riesgo",
        caption: "La pantalla principal de la app: cada alumno con el nivel y el porcentaje de riesgo que calculó el modelo.",
        note: APP_NOTE,
        screen: "kairolink-riesgo",
      },
      {
        id: "tutor",
        title: "Panel del tutor",
        caption: "En la web, el tutor ve a sus tutorados, sus asignaturas y las intervenciones pendientes.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/kairolink/tutor.png",
          width: 2048,
          height: 1280,
          alt: "Panel de control del tutor académico con sus tutorados, sus asignaturas y dos intervenciones pendientes.",
        },
      },
      {
        id: "lista",
        title: "Pase de lista",
        caption: "La asistencia se registra con un toque: asistencia, retardo, permiso o falta.",
        note: APP_NOTE,
        screen: "kairolink-lista",
      },
      {
        id: "casos",
        title: "Casos de intervención",
        caption: "Los casos se separan en académicos, personales y de salud, con su responsable.",
        note: APP_NOTE,
        screen: "kairolink-casos",
      },
      {
        id: "intervenciones",
        title: "Registro de intervenciones",
        caption: "Los mismos casos en la web, con la materia, el tipo de problema y lo que se acordó.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/kairolink/intervenciones.png",
          width: 2048,
          height: 1280,
          alt: "Registro de intervenciones con tres casos: académico, personal y de salud.",
        },
      },
      {
        id: "login",
        title: "Inicio de sesión",
        caption: "La entrada a la app, el sistema de alerta temprana.",
        note: APP_NOTE,
        screen: "kairolink-login",
      },
      {
        id: "tipo",
        title: "Tipo de lista",
        caption: "El docente elige si pasa lista por grupo, por materia o a sus tutorados.",
        note: APP_NOTE,
        screen: "kairolink-tipo",
      },
      {
        id: "asistencia",
        title: "Listas de asistencia",
        caption: "En la web la lista muestra el resumen del día y se puede exportar a CSV.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/kairolink/asistencia.png",
          width: 2048,
          height: 1280,
          alt: "Listas de asistencia de tutorados con el resumen de asistencias, retardos y faltas, y el estado de cada alumno.",
        },
      },
      {
        id: "nuevo",
        title: "Nueva intervención en la app",
        caption: "El tutor levanta un caso desde el teléfono, en el momento.",
        note: APP_NOTE,
        screen: "kairolink-nuevo",
      },
      {
        id: "nueva-web",
        title: "Nueva intervención en la web",
        caption: "El mismo registro desde la computadora.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/kairolink/nueva.png",
          width: 2048,
          height: 1280,
          alt: "Formulario para registrar una intervención con alumno, materia, tipo y descripción.",
        },
      },
      {
        id: "perfil",
        title: "Perfil",
        caption: "Los datos de la cuenta, la ayuda y el cierre de sesión.",
        note: APP_NOTE,
        screen: "kairolink-perfil",
      },
    ],
    hero: {
      eyebrow: "EdTech + ML aplicado",
      headline:
        "Detectar a los estudiantes en riesgo de deserción antes de que sea tarde.",
      lede: "Plataforma cross-platform para gestión educativa con un modelo KNN que puntúa, por alumno, el riesgo de deserción a partir de 9 indicadores académicos. Web en React/MUI para dirección y tutores; app Flutter para captura operativa en el aula; modelo Python expuesto como API Flask.",
    },
    highlights: [
      { label: "Modelo", value: "KNN anomaly detection (k=5)" },
      { label: "Features", value: "9 indicadores académicos" },
      { label: "Entrenamiento", value: "230 estudiantes · jul 2025" },
    ],
    sections: [
      {
        title: "Contexto",
        body: [
          "La deserción estudiantil es un problema que las instituciones suelen detectar tarde — cuando el alumno ya dejó de asistir. KairoLink nació para invertir esa secuencia: usar señales tempranas (asistencia, calificaciones, intervenciones) para identificar riesgo antes de que sea irreversible.",
          "Se diseñó como producto formal con modelo de negocio (Canvas, ficha técnica, resumen ejecutivo) y arquitectura cross-platform: la web es donde se orquesta, el móvil donde se capturan los datos del día a día, y el modelo ML donde se transforma eso en un score accionable.",
        ],
      },
      {
        title: "Pipeline del modelo",
        body: [
          "El EDA inicial sobre encuestas estudiantiles identificó nueve features predictoras: porcentaje de aprobación, promedio general, faltas promedio, ratio de faltas, intervenciones totales, materias repetidas, total de materias cursadas, asistencias promedio y retardos promedio.",
          "El modelo es un KNN de detección de anomalías (k=5) entrenado con scikit-learn sobre 230 estudiantes. Scoring por distancia al vecindario con umbral de anomalía calibrado al percentil 85 — devuelve score continuo y categoría de riesgo, no solo binario.",
          "El modelo vive detrás de una API Flask (`/predict`, `/health`) con el modelo persistido (`joblib`), escalador previo y parámetros en JSON versionado. Web y móvil consumen predicciones por HTTP; la respuesta incluye matrícula, score de anomalía, porcentaje de riesgo, categoría y timestamp.",
        ],
      },
      {
        title: "Arquitectura cross-platform",
        body: [
          "Web en React 19 + Vite + Material UI, organizada feature-first por rol (`auth`, `director`, `docente`, `tutor`). Dirección ve la foto global con Recharts; docentes capturan calificaciones con validaciones y evidencias (react-dropzone); tutores monitorean tutorados y registran intervenciones.",
          "App móvil en Flutter + Firebase, mismo patrón feature-first (`attendance`, `auth`, `home`, `interventions`, `profile`). Diseñada para uso en el aula: pase de lista offline-first y sync cuando hay red, consulta rápida entre clases, notificación de intervenciones.",
        ],
      },
      {
        title: "Honestidad sobre el modelo",
        body: [
          "Métricas reales del KNN: precisión 0.80, recall 0.26, F1 0.39. Traducción: cuando el modelo marca a alguien como riesgo, acierta 8 de cada 10 veces — pero se le escapan la mayoría de los verdaderos positivos.",
          "Es un modelo conservador, útil como señal temprana pero no como decisor único. Las siguientes iteraciones apuntan a: (1) subir el tamaño de muestra más allá de los 230 alumnos, (2) añadir features sociodemográficos y de comportamiento, (3) probar enfoques supervisados (Random Forest, Gradient Boosting) sobre el mismo dataset.",
          "El valor del proyecto no estuvo en perseguir F1 alto sino en demostrar el pipeline end-to-end: EDA → feature engineering → modelo → API → UI → decisión de tutor. La métrica se mejora después; la arquitectura hay que dejarla pensada desde el inicio.",
        ],
      },
    ],
  },
  {
    slug: "cacei",
    title: "Sistema CACEI",
    summary:
      "Plataforma de gestión universitaria para directores, docentes y tutores, evaluada contra el estándar de seguridad OWASP ASVS nivel 2.",
    year: "2025",
    role: "Lead developer",
    stack: [
      "React 19",
      "Material UI",
      "Vite",
      "Node.js",
      "TypeScript",
      "Express",
      "MySQL",
      "TypeORM",
      "sweetalert2",
    ],
    tags: ["EdTech", "Enterprise", "Seguridad"],
    status: "private",
    featured: true,
    viewsNote:
      "La interfaz dice KairoLink porque los dos proyectos comparten la misma plataforma web.",
    views: [
      {
        id: "calificaciones",
        title: "Calificaciones",
        caption: "El docente captura las actividades de cada unidad y la calificación final se calcula con su ponderación.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/calificaciones.png",
          width: 2048,
          height: 1280,
          alt: "Captura de calificaciones por unidad, con examen, proyecto y calificación final de cinco estudiantes.",
        },
      },
      {
        id: "dashboard",
        title: "Dashboard de dirección",
        caption: "Dirección ve el resumen de alumnos, personal, materias y alertas.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/dashboard.png",
          width: 2048,
          height: 1280,
          alt: "Dashboard del director con el total de alumnos, el personal activo, las materias activas y las alertas de riesgo.",
        },
      },
      {
        id: "docente",
        title: "Panel del docente",
        caption: "Sus materias, sus estudiantes y las intervenciones recientes en una sola vista.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/docente.png",
          width: 2048,
          height: 1280,
          alt: "Panel de control del docente con tres materias, cinco estudiantes y tres intervenciones recientes.",
        },
      },
      {
        id: "alumnos",
        title: "Datos de alumnos",
        caption: "La información de los estudiantes se importa con un archivo CSV y se consulta en una tabla con búsqueda.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/alumnos.png",
          width: 2048,
          height: 1280,
          alt: "Importación de alumnos por CSV y tabla de alumnos registrados con su carrera, estatus y materia.",
        },
      },
      {
        id: "materias",
        title: "Asignación de materias",
        caption: "Cada materia se organiza en grupos, y cada grupo tiene su profesor.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/materias.png",
          width: 2048,
          height: 1280,
          alt: "Cuatro materias con su cuatrimestre, sus grupos y el profesor asignado a cada uno.",
        },
      },
      {
        id: "personal",
        title: "Gestión de personal",
        caption: "Alta y edición de docentes, tutores y directores.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/personal.png",
          width: 2048,
          height: 1280,
          alt: "Tabla de personal con nombre, tipo, correo, teléfono y estado.",
        },
      },
      {
        id: "unidades",
        title: "Unidades",
        caption: "Cada unidad define sus fechas y sus actividades de evaluación con el porcentaje que vale cada una.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/unidades.png",
          width: 2048,
          height: 1280,
          alt: "Registro de unidades con las actividades de evaluación de una unidad: examen parcial 40% y proyecto final 60%.",
        },
      },
      {
        id: "listas",
        title: "Listas por asignatura",
        caption: "Las listas de cada grupo se cargan con un CSV y quedan ligadas a la materia y al profesor.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/listas.png",
          width: 2048,
          height: 1280,
          alt: "Carga de listas de alumnos por asignatura y una lista registrada de Base de Datos.",
        },
      },
      {
        id: "login",
        title: "Inicio de sesión",
        caption: "Una sola entrada: según el rol, abre dirección, docencia o tutoría.",
        note: CAPTURE_NOTE,
        image: {
          src: "/projects/cacei/login.png",
          width: 2048,
          height: 1280,
          alt: "Inicio de sesión con correo electrónico y contraseña.",
        },
      },
    ],
    hero: {
      eyebrow: "Gestión educativa + seguridad formal",
      headline:
        "Una plataforma académica diseñada contra el estándar OWASP ASVS 4.0.3 nivel 2.",
      lede: "Sistema multi-rol para gestión integral universitaria — matrícula, grupos, calificaciones, planeación académica — construido con arquitectura de microservicios y sometido a una evaluación formal de cumplimiento OWASP ASVS 4.0.3 nivel 2 como parte del proceso de acreditación CACEI.",
    },
    highlights: [
      { label: "Seguridad", value: "OWASP ASVS 4.0.3 Level 2" },
      { label: "Backend", value: "Microservicios Node.js / TypeScript" },
      { label: "Datos", value: "MySQL + TypeORM" },
    ],
    sections: [
      {
        title: "Contexto",
        body: [
          "CACEI es el organismo que acredita programas de ingeniería en México. Parte del proceso exige evidencia tanto académica (programas, carga, evaluaciones) como de prácticas de desarrollo de software seguro en los sistemas de la institución.",
          "El sistema nació para centralizar ambas cosas: ser la plataforma diaria de dirección, docentes y tutores, y a la vez servir como evidencia documentada de buenas prácticas de seguridad ante el organismo evaluador.",
        ],
      },
      {
        title: "Arquitectura",
        body: [
          "Frontend en React 19 + Vite + Material UI organizado feature-first por rol (director, docente, tutor, auth). Stores locales por feature, router v7 con lazy loading, formularios con validaciones centralizadas.",
          "Backend como microservicios Node.js/TypeScript con Express y TypeORM sobre MySQL. RBAC estricto por rol, con cada servicio responsable de una parte del dominio (matrícula, calificaciones, reportes, etc.).",
          "Comunicación cliente-servidor vía REST con axios, manejo de errores centralizado y feedback visual con sweetalert2.",
        ],
      },
      {
        title: "Seguridad formal",
        body: [
          "Elaboré una evaluación de cumplimiento contra OWASP ASVS 4.0.3 (Application Security Verification Standard) nivel 2 — verificación estándar — cubriendo arquitectura, autenticación, control de acceso, validación de entradas, criptografía, manejo de errores y logging.",
          "Validaciones académicas centralizadas en un módulo compartido: calificaciones (0–100), ponderación de actividades (1–100%), créditos (1–12), horas semanales (1–40), edad estudiantil (15–65). Cada regla con mensajes de error específicos y cobertura en tests.",
        ],
      },
      {
        title: "Lo que aprendí",
        body: [
          "Documentar el sistema contra un estándar formal obliga a hacer explícitas decisiones que normalmente quedan implícitas: ¿cómo manejamos sesiones? ¿qué tan largo es el password? ¿dónde está documentado el modelo de amenazas?",
          "El ejercicio subió la calidad del código más que cualquier refactor, porque cada requerimiento no cumplido se convierte en un ticket concreto. Recomendable para cualquier proyecto con stakeholders institucionales.",
        ],
      },
    ],
  },
  {
    slug: "pharmaoptigen",
    title: "PharmaOptiGen",
    summary:
      "Algoritmo genético que arma el plan de compra de una farmacia y balancea desabasto, caducidad y presupuesto.",
    year: "2025",
    role: "Lead developer",
    stack: [
      "Python",
      "NumPy",
      "pandas",
      "SciPy",
      "Matplotlib",
      "tkinter",
      "Genetic Algorithms",
    ],
    tags: ["Optimización", "Healthcare", "OR / ML"],
    status: "private",
    featured: true,
    views: [
      {
        id: "resultados",
        title: "Plan de compra",
        caption: "El resultado: qué pedir, cuánto y cuándo, ordenado por urgencia, junto con lo que ya caducó.",
        note: OUTPUT_NOTE,
        screen: "pharmaoptigen-results",
      },
      {
        id: "principal",
        title: "Ventana principal",
        caption: "Se eligen los archivos de inventario y ventas, y se ajustan el presupuesto y los parámetros del algoritmo.",
        note: WINDOW_NOTE,
        screen: "pharmaoptigen-main",
      },
      {
        id: "demanda",
        title: "Demanda y stock del paracetamol",
        caption: "La demanda semanal contra el stock con el que se cerró cada semana.",
        note: CHART_NOTE,
        image: {
          src: "/projects/pharmaoptigen/demanda.png",
          width: 2100,
          height: 980,
          alt: "Gráfica de stock contra demanda semanal del paracetamol, de enero de 2024 a marzo de 2025. La demanda se mueve casi siempre entre 13 y 29 unidades y el stock entre 18 y 44.",
        },
      },
      {
        id: "corriendo",
        title: "Optimización en curso",
        caption: "El algoritmo corre en un hilo aparte, así que la ventana sigue respondiendo.",
        note: WINDOW_NOTE,
        screen: "pharmaoptigen-running",
      },
      {
        id: "fitness",
        title: "Evolución del algoritmo",
        caption: "El costo del mejor plan en cada generación. Cae de golpe en la 14, cuando encuentra un plan sin las penalizaciones más graves, y sigue bajando hasta la 100.",
        note: CHART_NOTE,
        image: {
          src: "/projects/pharmaoptigen/fitness.png",
          width: 1400,
          height: 840,
          alt: "Gráfica del mejor fitness por generación: cerca de un billón durante 13 generaciones, cae en la 14 y termina en 3,283,037 en la 100.",
        },
      },
      {
        id: "total",
        title: "Costo total y próximos a caducar",
        caption: "El final del plan: 47 pedidos por 18,203.90, dentro del presupuesto de 20,000, y lo que está por caducar.",
        note: OUTPUT_NOTE,
        screen: "pharmaoptigen-results-end",
      },
      {
        id: "losartan",
        title: "Demanda y stock del losartán",
        caption: "La misma comparación se puede ver para cualquiera de los medicamentos del inventario.",
        note: CHART_NOTE,
        image: {
          src: "/projects/pharmaoptigen/demanda-losartan.png",
          width: 2100,
          height: 980,
          alt: "Gráfica de stock contra demanda semanal del losartán, de enero de 2024 a marzo de 2025.",
        },
      },
    ],
    hero: {
      eyebrow: "Investigación de operaciones",
      headline:
        "Planes de reposición farmacéutica generados por un algoritmo genético multi-objetivo.",
      lede: "Un sistema de escritorio que, dados inventario y ventas históricas, genera un plan de compra semanal que minimiza rotura de stock y merma por caducidad mientras respeta el presupuesto y la capacidad de almacenamiento.",
    },
    highlights: [
      { label: "Modelado", value: "Medicamento · ItemReposición · Plan" },
      { label: "Solver", value: "GA con 6 penalizaciones" },
      { label: "Demanda", value: "Stock de seguridad 95% servicio" },
    ],
    sections: [
      {
        title: "Contexto",
        body: [
          "Las farmacias independientes manejan cientos de SKUs con demanda variable, fechas de caducidad y restricciones de capital. La reposición manual tiende a sobre-stockear best-sellers y dejar huecos en la cola larga — o, peor, a comprar stock que vence antes de venderse.",
          "El objetivo fue diseñar un sistema que, a partir de histórico de ventas, inventario actual y fechas de caducidad, generara un plan de compra semanal que balanceara disponibilidad, merma y costo simultáneamente.",
        ],
      },
      {
        title: "Modelado del problema",
        body: [
          "Modelé el dominio con tres clases: `Medicamento` (código, costo unitario, caducidad, tiempo de entrega), `ItemDeReposicion` (cuánto pedir y en qué semana) y `PlanDeReposicion` (colección de items candidatos).",
          "La demanda por SKU se agrupa semanalmente usando el calendario ISO de pandas; a partir de ahí calculo promedio y desviación estándar por código. El stock de seguridad sale de la distribución normal inversa con nivel de servicio 95% (`scipy.stats.norm.ppf`).",
          "La función de fitness combina seis penalizaciones: rotura de stock, presupuesto, caducidad, obsolescencia, variación respecto al pedido anterior y almacenamiento. Los pesos son ajustables desde la UI para que el usuario pueda priorizar disponibilidad vs. costo según la temporada.",
        ],
      },
      {
        title: "Interfaz y ejecución",
        body: [
          "Frontend de escritorio en tkinter con tablas interactivas (`pandastable`) para editar inventario y ventas en vivo. La corrida del GA va en un hilo separado comunicándose con la UI por una `queue` de mensajes para no bloquear la ventana.",
          "Los resultados se muestran con `matplotlib`: evolución del fitness por generación, plan de compra final y proyección de stock semana a semana. Exportable a CSV para auditoría.",
        ],
      },
      {
        title: "Lo interesante",
        body: [
          "Lo que más tiempo consumió no fue el algoritmo sino la función de fitness: cada penalización influye de forma diferente según la topología del problema. Con pesos ingenuos el GA converge a planes degenerados (comprar 0 de todo, minimizando costo pero maximizando rotura).",
          "Lección: en optimización aplicada, la modelación del problema pesa más que el solver. Un GA con fitness bien calibrado bate a un solver exacto con fitness mal planteada.",
        ],
      },
    ],
  },
  {
    slug: "1to1-ai",
    title: "1 to 1 AI",
    summary:
      "Plataforma SaaS donde los negocios atienden a sus clientes por WhatsApp con agentes de IA. Trabajo en el motor, la mensajería y las herramientas para configurarlos y probarlos.",
    year: "2026",
    role: "Ingeniero de software",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL + RLS",
      "Vercel AI SDK",
      "Claude",
      "Gemini",
      "Tailwind CSS",
      "Tiptap",
      "FFmpeg",
      "Vercel Flags",
    ],
    tags: ["Agentes de IA", "SaaS", "WhatsApp"],
    status: "live",
    featured: false,
    fromJob: true,
    productDemo: true,
    hero: {
      eyebrow: "Agentes de IA",
      headline: "Empleados de IA que atienden, venden y cobran por WhatsApp.",
      lede: "1 to 1 AI es una plataforma donde cada negocio tiene sus propios empleados de IA. Conversan con los clientes, dan seguimiento, confirman pagos y piden ayuda cuando la necesitan. Desde enero de 2026 desarrollo ahí funciones de punta a punta.",
    },
    highlights: [
      { label: "Entrega", value: "Más de 850 pull requests integrados en 2026" },
      { label: "Alcance", value: "De la base de datos a la interfaz" },
      { label: "Modalidad", value: "Jornada completa, en remoto" },
    ],
    sections: [
      {
        title: "Mensajería en vivo",
        body: [
          "Construí el tablero donde las personas y los empleados AI comparten las conversaciones: columnas, etiquetas, respuestas rápidas, reacciones, stickers y archivos.",
          "Todo se actualiza en el momento, y los envíos salen de una cola que reintenta cuando algo falla.",
        ],
      },
      {
        title: "Empleados AI que se configuran escribiendo",
        body: [
          "Diseñé y construí por fases su segunda versión. El negocio escribe las instrucciones con sus palabras y ahí mismo indica qué puede hacer el empleado AI, como mandar un archivo, cobrar o pasar la conversación a una persona.",
          "También hice el editor, con borrador, publicación e historial, y trabajé en que cada respuesta cueste menos.",
        ],
      },
      {
        title: "Un Manager que trabaja contigo",
        body: [
          "Construí el Manager AI, un chat que responde preguntas sobre el negocio, crea y ajusta empleados AI y propone mejoras.",
          "Nada se aplica a ciegas: la persona revisa cada propuesta y decide.",
        ],
      },
      {
        title: "Probar antes de salir",
        body: [
          "Creé un espacio para probar a un empleado AI sin enviarle mensajes a nadie, y herramientas para comprobar que la plataforma aguanta mucha carga.",
        ],
      },
      {
        title: "Archivos, cobros y diseño",
        body: [
          "Trabajé en el manejo de archivos, en la transcripción de audios e imágenes y en parte de los cobros, como el pago con comprobante.",
          "Además armé el estándar de UX y UI que usa el equipo.",
        ],
      },
    ],
  },
] as const;

export const personalProjects = projects.filter((p) => !p.fromJob);

export const jobProjects = projects.filter((p) => p.fromJob);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): readonly string[] {
  return projects.map((p) => p.slug);
}
