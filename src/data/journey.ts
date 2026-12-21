export type StopKind = "estudio" | "trabajo" | "proyecto";

export type Stop = {
  id: string;
  name: string;
  year: string;
  period: string;
  kind: StopKind;
  detail: string;
  link?: { label: string; href: string };
};

/** Paradas en orden cronológico. */
export const journey: readonly Stop[] = [
  {
    id: "universidad",
    name: "Universidad",
    year: "2022",
    period: "2022 a 2025",
    kind: "estudio",
    detail:
      "Estudié Ingeniería en Software en la Universidad Politécnica de Chiapas. De ahí salieron mis primeros proyectos.",
    link: { label: "Ver mi formación", href: "/about" },
  },
  {
    id: "pharmaoptigen",
    name: "PharmaOptiGen",
    year: "2025",
    period: "Marzo de 2025",
    kind: "proyecto",
    detail:
      "Un algoritmo genético que arma el plan de compra de una farmacia para que el medicamento no falte ni caduque.",
    link: { label: "Ver el proyecto", href: "/projects/pharmaoptigen" },
  },
  {
    id: "cafe",
    name: "Calidad del café",
    year: "2025",
    period: "Marzo a agosto de 2025",
    kind: "trabajo",
    detail:
      "Como freelance lideré un modelo para predecir la calidad del café, del análisis inicial a la entrega.",
    link: { label: "Ver mi experiencia", href: "/about" },
  },
  {
    id: "cacei",
    name: "Sistema CACEI",
    year: "2025",
    period: "2025",
    kind: "proyecto",
    detail:
      "Una plataforma académica con varios roles y una evaluación formal de seguridad contra OWASP ASVS.",
    link: { label: "Ver el proyecto", href: "/projects/cacei" },
  },
  {
    id: "kairolink",
    name: "KairoLink",
    year: "2025",
    period: "Mediados de 2025",
    kind: "proyecto",
    detail:
      "Una web, una app móvil y un modelo que avisa qué estudiantes están en riesgo de dejar la escuela.",
    link: { label: "Ver el proyecto", href: "/projects/kairolink" },
  },
  {
    id: "neurotry",
    name: "Neurotry",
    year: "2025",
    period: "Septiembre a diciembre de 2025",
    kind: "trabajo",
    detail:
      "Mis prácticas profesionales: un sistema de deudas con IA y un chatbot de WhatsApp para planear los pagos.",
    link: { label: "Ver mi experiencia", href: "/about" },
  },
  {
    id: "1to1-ai",
    name: "1 to 1 AI",
    year: "2026",
    period: "Enero de 2026 a hoy",
    kind: "trabajo",
    detail:
      "Mi trabajo actual: una plataforma de agentes de IA que atienden clientes por WhatsApp.",
    link: { label: "Ver qué hago ahí", href: "/projects/1to1-ai" },
  },
];
