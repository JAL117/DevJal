import type { Localizable } from "@/lib/i18n";

export type Experience = {
  company: string;
  role: string;
  period: string;
  mode: string;
  summary: string;
  points: readonly string[];
  href?: string;
};

export const experience: Localizable<readonly Experience[]> = [
  {
    company: "1 to 1 AI",
    role: { es: "Ingeniero de software", en: "Software engineer" },
    period: { es: "Enero de 2026 a hoy", en: "January 2026 to today" },
    mode: { es: "Jornada completa, remoto", en: "Full-time, remote" },
    summary: {
      es: "Desarrollo funciones de punta a punta en una plataforma SaaS de agentes de IA que atienden clientes por WhatsApp: el motor de los agentes, la mensajería, el Manager AI y el entorno de pruebas.",
      en: "I build features end to end on a SaaS platform of AI agents that serve customers on WhatsApp: the agent engine, the messaging, the AI Manager and the testing environment.",
    },
    points: [
      {
        es: "Más de 850 pull requests integrados en 2026.",
        en: "850+ pull requests merged in 2026.",
      },
      {
        es: "Diseñé y construí por fases la versión 2 de los agentes, con acciones que se escriben dentro de sus instrucciones.",
        en: "Designed and built version 2 of the agents in phases, with actions written right inside their instructions.",
      },
      {
        es: "Construí el Manager AI, un chat que crea y ajusta agentes, analiza el negocio y propone cambios que una persona aprueba.",
        en: "Built the AI Manager, a chat that creates and adjusts agents, analyzes the business and suggests changes for a person to approve.",
      },
      {
        es: "Construí el módulo de mensajería: tablero, etiquetas, respuestas rápidas, multimedia y una cola de envío con reintentos.",
        en: "Built the messaging module: board, tags, quick replies, media and a sending queue with retries.",
      },
      {
        es: "Creé un entorno para probar agentes sin enviar mensajes reales, y herramientas para probar la plataforma con mucha carga.",
        en: "Created an environment to test agents without sending real messages, and tools to test the platform under heavy load.",
      },
      {
        es: "Armé el estándar de UX y UI del equipo.",
        en: "Put together the team's UX and UI standard.",
      },
    ],
    href: "/projects/1to1-ai",
  },
  {
    company: "Neurotry",
    role: { es: "Ingeniero de software", en: "Software engineer" },
    period: {
      es: "Septiembre a diciembre de 2025",
      en: "September to December 2025",
    },
    mode: { es: "Prácticas profesionales, remoto", en: "Internship, remote" },
    summary: {
      es: "Sistema de gestión de deudas con IA y un chatbot de WhatsApp que ayuda a planear los pagos.",
      en: "A debt management system with AI and a WhatsApp chatbot that helps people plan their payments.",
    },
    points: [
      {
        es: "Desarrollé el sistema con Next.js, PostgreSQL y Google Gemini.",
        en: "Developed the system with Next.js, PostgreSQL and Google Gemini.",
      },
      {
        es: "Construí el chatbot con procesamiento de lenguaje natural y los métodos avalancha y bola de nieve para ordenar los pagos.",
        en: "Built the chatbot with natural language processing and the avalanche and snowball methods to prioritize payments.",
      },
      {
        es: "Implementé pruebas unitarias, de integración y E2E con 87.5% de cobertura.",
        en: "Implemented unit, integration and E2E tests with 87.5% coverage.",
      },
      {
        es: "Diseñé un dashboard con métricas financieras en tiempo real y gestioné el despliegue en Vercel.",
        en: "Designed a dashboard with real-time financial metrics and managed the deployment on Vercel.",
      },
    ],
  },
  {
    company: "Freelance",
    role: {
      es: "Líder de proyecto y desarrollador full-stack",
      en: "Project lead and full-stack developer",
    },
    period: { es: "Marzo a agosto de 2025", en: "March to August 2025" },
    mode: {
      es: "Tuxtla Gutiérrez, híbrido",
      en: "Tuxtla Gutiérrez, Mexico, hybrid",
    },
    summary: {
      es: "Modelo predictivo de calidad del café, desde el análisis inicial hasta la entrega al cliente.",
      en: "A predictive model for coffee quality, from the first analysis to client delivery.",
    },
    points: [
      {
        es: "Lideré el proyecto de principio a fin y llevé la relación con el cliente.",
        en: "Led the project from start to finish and managed the client relationship.",
      },
      {
        es: "Desarrollé la aplicación web en React para recolectar los datos.",
        en: "Developed the React web app used to collect the data.",
      },
      {
        es: "Hice el análisis exploratorio para encontrar las variables clave del negocio.",
        en: "Ran the exploratory analysis to find the business's key variables.",
      },
      {
        es: "Construí los dashboards con los que se presentaron los resultados.",
        en: "Built the dashboards used to present the results.",
      },
    ],
  },
];

export type Education = {
  school: string;
  degree: string;
  period: string;
  note: string;
};

export const education: Localizable<Education> = {
  school: "Universidad Politécnica de Chiapas",
  degree: { es: "Ingeniería en Software", en: "Software Engineering" },
  period: { es: "2022 a 2025", en: "2022 to 2025" },
  note: {
    es: "Egresado, título en trámite.",
    en: "Coursework completed, degree certificate in process.",
  },
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export const certifications: Localizable<readonly Certification[]> = [
  { name: "AWS Academy Cloud Architecting", issuer: "Amazon Web Services", year: "2024" },
  { name: "AWS Academy Introduction to Cloud", issuer: "Amazon Web Services", year: "2024" },
  {
    name: {
      es: "Diseño de Experiencia del Usuario (UX)",
      en: "User Experience (UX) Design",
    },
    issuer: "Google",
    year: "2024",
  },
  { name: "Python Essentials 1", issuer: "Cisco", year: "2024" },
  { name: "Network Support and Security", issuer: "Cisco", year: "2024" },
  { name: "Networking Basics", issuer: "Cisco", year: "2024" },
  { name: "Operating Systems Basics", issuer: "Cisco", year: "2024" },
  { name: "Computer Hardware Basics", issuer: "Cisco", year: "2024" },
];
