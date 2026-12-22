import type { Localizable } from "@/lib/i18n";

export type StopKind = "estudio" | "trabajo" | "proyecto";

/** El ícono de cada parada; el componente lo convierte en uno de lucide. */
export type StopIcon =
  | "graduation"
  | "laptop"
  | "pill"
  | "coffee"
  | "shield"
  | "chart"
  | "wallet"
  | "bot";

export type Stop = {
  id: string;
  name: string;
  year: string;
  period: string;
  kind: StopKind;
  icon: StopIcon;
  detail: string;
  link?: { label: string; href: string };
};

/** Paradas en orden cronológico. */
export const journey: Localizable<readonly Stop[]> = [
  {
    id: "universidad",
    name: { es: "Universidad", en: "University" },
    year: "2022",
    period: { es: "2022 a 2025", en: "2022 to 2025" },
    kind: "estudio",
    icon: "graduation",
    detail: {
      es: "Estudié Ingeniería en Software en la Universidad Politécnica de Chiapas. De ahí salieron mis primeros proyectos.",
      en: "I studied Software Engineering at the Universidad Politécnica de Chiapas. My first projects came out of it.",
    },
    link: {
      label: { es: "Ver mi formación", en: "See my education" },
      href: "/about",
    },
  },
  {
    id: "primeros-trabajos",
    name: { es: "Primeros trabajos", en: "First jobs" },
    year: "2023",
    period: { es: "2023 a 2024", en: "2023 to 2024" },
    kind: "trabajo",
    icon: "laptop",
    detail: {
      es: "Empecé como desarrollador front-end: un sistema de pagos y una app de comandas para un restaurante, los dos en React. Después hice pruebas de software como QA.",
      en: "I started as a front-end developer: a payment system and an ordering app for a restaurant, both in React. Then I did software testing as a QA analyst.",
    },
    link: {
      label: { es: "Ver mi experiencia", en: "See my experience" },
      href: "/about",
    },
  },
  {
    id: "pharmaoptigen",
    name: "PharmaOptiGen",
    year: "2025",
    period: { es: "Marzo de 2025", en: "March 2025" },
    kind: "proyecto",
    icon: "pill",
    detail: {
      es: "Un algoritmo genético que arma el plan de compra de una farmacia para que el medicamento no falte ni caduque.",
      en: "A genetic algorithm that builds a pharmacy's purchase plan so medicine neither runs out nor expires.",
    },
    link: {
      label: { es: "Ver el proyecto", en: "See the project" },
      href: "/projects/pharmaoptigen",
    },
  },
  {
    id: "cafe",
    name: { es: "Calidad del café", en: "Coffee quality" },
    year: "2025",
    period: { es: "Marzo a agosto de 2025", en: "March to August 2025" },
    kind: "trabajo",
    icon: "coffee",
    detail: {
      es: "Como freelance lideré un modelo para predecir la calidad del café, del análisis inicial a la entrega.",
      en: "As a freelancer, I led a model that predicts coffee quality, from the first analysis to delivery.",
    },
    link: {
      label: { es: "Ver mi experiencia", en: "See my experience" },
      href: "/about",
    },
  },
  {
    id: "cacei",
    name: { es: "Sistema CACEI", en: "CACEI System" },
    year: "2025",
    period: "2025",
    kind: "proyecto",
    icon: "shield",
    detail: {
      es: "Una plataforma académica con varios roles y una evaluación formal de seguridad contra OWASP ASVS.",
      en: "An academic platform with several roles and a formal security assessment against OWASP ASVS.",
    },
    link: {
      label: { es: "Ver el proyecto", en: "See the project" },
      href: "/projects/cacei",
    },
  },
  {
    id: "kairolink",
    name: "KairoLink",
    year: "2025",
    period: { es: "Mediados de 2025", en: "Mid-2025" },
    kind: "proyecto",
    icon: "chart",
    detail: {
      es: "Una web, una app móvil y un modelo que avisa qué estudiantes están en riesgo de dejar la escuela.",
      en: "A web app, a mobile app and a model that flags which students are at risk of dropping out.",
    },
    link: {
      label: { es: "Ver el proyecto", en: "See the project" },
      href: "/projects/kairolink",
    },
  },
  {
    id: "neurotry",
    name: "Neurotry",
    year: "2025",
    period: {
      es: "Septiembre a diciembre de 2025",
      en: "September to December 2025",
    },
    kind: "trabajo",
    icon: "wallet",
    detail: {
      es: "Mis prácticas profesionales: un sistema de deudas con IA y un chatbot de WhatsApp para planear los pagos.",
      en: "My internship: a debt management system with AI and a WhatsApp chatbot to plan payments.",
    },
    link: {
      label: { es: "Ver mi experiencia", en: "See my experience" },
      href: "/about",
    },
  },
  {
    id: "1to1-ai",
    name: "1 to 1 AI",
    year: "2026",
    period: { es: "Enero de 2026 a hoy", en: "January 2026 to today" },
    kind: "trabajo",
    icon: "bot",
    detail: {
      es: "Mi trabajo actual: una plataforma de agentes de IA que atienden clientes por WhatsApp.",
      en: "My current job: a platform of AI agents that serve customers on WhatsApp.",
    },
    link: {
      label: { es: "Ver qué hago ahí", en: "See what I do there" },
      href: "/projects/1to1-ai",
    },
  },
];
