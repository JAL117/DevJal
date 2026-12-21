export const siteConfig = {
  name: "José Alberto Morales Solórzano",
  shortName: "José Alberto Morales",
  role: { es: "Ingeniero de software", en: "Software engineer" },
  location: { es: "Chiapas, México", en: "Chiapas, Mexico" },
  tagline: {
    es: "Ingeniero de software full-stack. Convierto ideas en software útil: la interfaz, el servidor, la base de datos y la inteligencia artificial.",
    en: "Full-stack software engineer. I turn ideas into useful software: the interface, the server, the database and the artificial intelligence.",
  },
  email: "jagvms117@gmail.com",
  url: "https://dev-jal.vercel.app",
  socials: {
    github: "https://github.com/JAL117",
    linkedin: "https://www.linkedin.com/in/jal117/",
  },
  nav: [
    { label: { es: "Sobre mí", en: "About me" }, href: "/about" },
    { label: { es: "Experiencia", en: "Experience" }, href: "/#experiencia" },
    { label: { es: "Proyectos", en: "Projects" }, href: "/projects" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
