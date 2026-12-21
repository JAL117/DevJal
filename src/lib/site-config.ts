export const siteConfig = {
  name: "José Alberto Morales Solórzano",
  shortName: "José Alberto Morales",
  role: "Ingeniero de software",
  location: "Chiapas, México",
  tagline:
    "Ingeniero de software full-stack. Convierto ideas en software útil: la interfaz, el servidor, la base de datos y la inteligencia artificial.",
  email: "jagvms117@gmail.com",
  url: "https://dev-jal.vercel.app",
  socials: {
    github: "https://github.com/JAL117",
    linkedin: "https://www.linkedin.com/in/jal117/",
  },
  nav: [
    { label: "Sobre mí", href: "/about" },
    { label: "Experiencia", href: "/#experiencia" },
    { label: "Proyectos", href: "/projects" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
