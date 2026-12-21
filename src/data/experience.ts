export type Experience = {
  company: string;
  role: string;
  period: string;
  mode: string;
  summary: string;
  points: readonly string[];
  href?: string;
};

export const experience: readonly Experience[] = [
  {
    company: "1 to 1 AI",
    role: "Ingeniero de software",
    period: "Enero de 2026 a hoy",
    mode: "Jornada completa, remoto",
    summary:
      "Desarrollo funciones de punta a punta en una plataforma SaaS de agentes de IA que atienden clientes por WhatsApp: el motor de los agentes, la mensajería, el Manager AI y el entorno de pruebas.",
    points: [
      "Más de 850 pull requests integrados en 2026.",
      "Diseñé y construí por fases la versión 2 de los agentes, con acciones que se escriben dentro de sus instrucciones.",
      "Construí el Manager AI, un chat que crea y ajusta agentes, analiza el negocio y propone cambios que una persona aprueba.",
      "Construí el módulo de mensajería: tablero, etiquetas, respuestas rápidas, multimedia y una cola de envío con reintentos.",
      "Creé un entorno para probar agentes sin enviar mensajes reales, y herramientas para probar la plataforma con mucha carga.",
      "Armé el estándar de UX y UI del equipo.",
    ],
    href: "/projects/1to1-ai",
  },
  {
    company: "Neurotry",
    role: "Ingeniero de software",
    period: "Septiembre a diciembre de 2025",
    mode: "Prácticas profesionales, remoto",
    summary:
      "Sistema de gestión de deudas con IA y un chatbot de WhatsApp que ayuda a planear los pagos.",
    points: [
      "Desarrollé el sistema con Next.js, PostgreSQL y Google Gemini.",
      "Construí el chatbot con procesamiento de lenguaje natural y los métodos avalancha y bola de nieve para ordenar los pagos.",
      "Implementé pruebas unitarias, de integración y E2E con 87.5% de cobertura.",
      "Diseñé un dashboard con métricas financieras en tiempo real y gestioné el despliegue en Vercel.",
    ],
  },
  {
    company: "Freelance",
    role: "Líder de proyecto y desarrollador full-stack",
    period: "Marzo a agosto de 2025",
    mode: "Tuxtla Gutiérrez, híbrido",
    summary:
      "Modelo predictivo de calidad del café, desde el análisis inicial hasta la entrega al cliente.",
    points: [
      "Lideré el proyecto de principio a fin y llevé la relación con el cliente.",
      "Desarrollé la aplicación web en React para recolectar los datos.",
      "Hice el análisis exploratorio para encontrar las variables clave del negocio.",
      "Construí los dashboards con los que se presentaron los resultados.",
    ],
  },
];

export const education = {
  school: "Universidad Politécnica de Chiapas",
  degree: "Ingeniería en Software",
  period: "2022 a 2025",
  note: "Egresado, título en trámite.",
} as const;

export const certifications: readonly {
  name: string;
  issuer: string;
  year: string;
}[] = [
  { name: "AWS Academy Cloud Architecting", issuer: "Amazon Web Services", year: "2024" },
  { name: "AWS Academy Introduction to Cloud", issuer: "Amazon Web Services", year: "2024" },
  { name: "Diseño de Experiencia del Usuario (UX)", issuer: "Google", year: "2024" },
  { name: "Python Essentials 1", issuer: "Cisco", year: "2024" },
  { name: "Network Support and Security", issuer: "Cisco", year: "2024" },
  { name: "Networking Basics", issuer: "Cisco", year: "2024" },
  { name: "Operating Systems Basics", issuer: "Cisco", year: "2024" },
  { name: "Computer Hardware Basics", issuer: "Cisco", year: "2024" },
];
