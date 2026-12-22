import type { Localizable } from "@/lib/i18n";

export type Experience = {
  company: string;
  role: string;
  period: string;
  mode: string;
  summary: string;
  points: readonly string[];
  href?: string;
  /** Primeros trabajos: en el inicio se agrupan en una sola fila. */
  early?: boolean;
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
    period: { es: "Septiembre a diciembre de 2025", en: "September to December 2025" },
    mode: { es: "Prácticas profesionales, remoto", en: "Internship, remote" },
    summary: {
      es: "El MVP de un sistema de deudas con IA y un bot de WhatsApp que ayuda a planear los pagos. Lo construí de punta a punta, con revisión semanal del supervisor técnico.",
      en: "The MVP of a debt management system with AI and a WhatsApp bot that helps people plan their payments. I built it end to end, with a weekly review from the technical supervisor.",
    },
    points: [
      {
        es: "Hice la web y la API en Next.js con PostgreSQL, y la desplegué en Vercel.",
        en: "Built the web app and the API in Next.js with PostgreSQL, and deployed it on Vercel.",
      },
      {
        es: "Integré Google Gemini para armar el plan de pagos y un bot de WhatsApp con Twilio que guía la captura de cada deuda.",
        en: "Integrated Google Gemini to build the payment plan, and a WhatsApp bot with Twilio that guides users through entering each debt.",
      },
      {
        es: "Ordené los pagos con el método avalancha: primero la deuda con el interés más alto.",
        en: "Prioritized payments with the avalanche method: the debt with the highest interest goes first.",
      },
      {
        es: "45 pruebas unitarias, de integración y E2E, con 87.5% de cobertura.",
        en: "45 unit, integration and E2E tests, with 87.5% coverage.",
      },
      {
        es: "Tiempos medidos: la API responde en 1.8 s y el dashboard carga en 1.4 s.",
        en: "Measured times: the API responds in 1.8 s and the dashboard loads in 1.4 s.",
      },
    ],
    href: "/projects/neurotry",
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
  {
    company: "SWITCH Tecnologías",
    role: { es: "Analista de calidad (QA)", en: "Quality assurance analyst" },
    period: { es: "Agosto de 2024", en: "August 2024" },
    mode: { es: "Chiapas, presencial", en: "Chiapas, Mexico, on-site" },
    summary: {
      es: "Pruebas de software para el equipo de desarrollo.",
      en: "Software testing for the development team.",
    },
    points: [
      {
        es: "Diseñé y ejecuté casos de prueba, y documenté los resultados.",
        en: "Designed and ran test cases, and documented the results.",
      },
      {
        es: "Di seguimiento a los defectos con el equipo de desarrollo hasta resolver los críticos.",
        en: "Tracked defects with the development team until the critical ones were resolved.",
      },
    ],
    early: true,
  },
  {
    company: "Ardon, Carnes & Grill",
    role: { es: "Desarrollador front-end", en: "Front-end developer" },
    period: { es: "Septiembre a diciembre de 2023", en: "September to December 2023" },
    mode: { es: "Tuxtla Gutiérrez", en: "Tuxtla Gutiérrez, Mexico" },
    summary: {
      es: "Una app web de comandas y menú digital para un restaurante.",
      en: "A web app for orders and a digital menu for a restaurant.",
    },
    points: [
      {
        es: "La hice en React y Bootstrap, adaptable a cualquier pantalla.",
        en: "Built it with React and Bootstrap, responsive on any screen.",
      },
      {
        es: "La conecté con el backend por medio de APIs REST.",
        en: "Connected it to the backend through REST APIs.",
      },
    ],
    early: true,
    href: "/projects/ardon",
  },
  {
    company: "CVM",
    role: { es: "Desarrollador front-end", en: "Front-end developer" },
    period: { es: "Mayo a agosto de 2023", en: "May to August 2023" },
    mode: { es: "Chiapa de Corzo", en: "Chiapa de Corzo, Mexico" },
    summary: {
      es: "Un sistema de gestión de pagos que modernizó el registro financiero.",
      en: "A payment management system that modernized financial record-keeping.",
    },
    points: [
      {
        es: "Lo hice en React, cuidando la experiencia de quien lo usa todos los días.",
        en: "Built it in React, with care for the people using it every day.",
      },
      {
        es: "Lo integré con el backend existente.",
        en: "Integrated it with the existing backend.",
      },
    ],
    early: true,
    href: "/projects/cvm",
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
  /** La credencial pública, para comprobarla. */
  href?: string;
};

export const certifications: Localizable<readonly Certification[]> = [
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: "2025",
    href: "https://www.credly.com/badges/cb2e7bdd-695b-4a2c-86df-90213b0fbb50/public_url",
  },
  {
    name: "AWS Academy Cloud Architecting",
    issuer: "Amazon Web Services",
    year: "2024",
    href: "https://www.credly.com/badges/8073821a-2ba8-4ed3-bbcc-0b4485e8fcc8/public_url",
  },
  {
    name: "AWS Academy Introduction to Cloud",
    issuer: "Amazon Web Services",
    year: "2024",
    href: "https://www.credly.com/badges/df5d17fc-583b-49bf-86c9-ad16f88ccfd6/public_url",
  },
  {
    name: {
      es: "Diseño de Experiencia del Usuario (UX)",
      en: "User Experience (UX) Design",
    },
    issuer: { es: "Google, en Coursera", en: "Google, on Coursera" },
    year: "2024",
    href: "https://www.credly.com/badges/225a4b62-5123-4ffb-91c8-d4db64ae9b72/public_url",
  },
  {
    name: "Python Essentials 1",
    issuer: "Cisco",
    year: "2024",
    href: "https://www.credly.com/badges/3bcb32a8-7492-41bd-a704-ea5e2485e704/public_url",
  },
  { name: "Network Support and Security", issuer: "Cisco", year: "2024" },
  { name: "Networking Basics", issuer: "Cisco", year: "2024" },
  { name: "Operating Systems Basics", issuer: "Cisco", year: "2024" },
  { name: "Computer Hardware Basics", issuer: "Cisco", year: "2024" },
];
