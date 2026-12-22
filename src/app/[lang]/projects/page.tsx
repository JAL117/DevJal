import type { Metadata } from "next";
import {
  getFeaturedProjects,
  getMoreProjects,
  getProjects,
  type Project,
} from "@/data/projects";
import { FadeIn, StaggerContainer } from "@/components/motion/fade-in";
import { ProjectCard } from "@/components/projects/project-card";
import { PROJECTS_NOTE } from "@/components/projects/view-content";
import { localeAlternates, type Locale } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/locale-params";

const TEXT = {
  es: {
    metaTitle: "Proyectos",
    metaDescription:
      "Proyectos de educación, IA, machine learning, IoT, salud veterinaria, seguridad y sistemas para negocios.",
    title: "Mis proyectos",
    intro:
      "Plataformas para escuelas y clínicas veterinarias, un optimizador para farmacias, un monitor de energía en tiempo real, un asistente de ventas con IA y sistemas para una financiera y un restaurante. Cada uno empezó con un problema concreto.",
  },
  en: {
    metaTitle: "Projects",
    metaDescription:
      "Projects in education, AI, machine learning, IoT, veterinary health, security and business systems.",
    title: "My projects",
    intro:
      "Platforms for schools and veterinary clinics, an optimizer for pharmacies, a real-time energy monitor, an AI sales assistant and systems for a lender and a restaurant. Each one started with a specific problem.",
  },
};

/**
 * Lugar de cada proyecto en el mosaico (12 columnas en escritorio, 2 en tablet): grande a la izquierda, grande a la
 * derecha, tres iguales y grande a la izquierda, para que el ojo zigzaguee en lugar de bajar en línea recta.
 * `media` es el alto mínimo de la imagen en esa fila.
 */
const PLACEMENT: Record<string, { cell: string; media?: string }> = {
  "1to1-ai": { cell: "md:col-span-2 lg:col-span-8", media: "min-h-72 lg:min-h-80" },
  neurotry: { cell: "lg:col-span-4", media: "lg:min-h-80" },
  kairolink: { cell: "md:col-span-2 lg:col-span-7 lg:col-start-6 lg:row-span-2" },
  cacei: { cell: "lg:col-span-5 lg:col-start-1" },
  pharmaoptigen: { cell: "lg:col-span-5 lg:col-start-1" },
  pawcure: { cell: "lg:col-span-4" },
  "asistente-ventas": { cell: "lg:col-span-4" },
  powerwatch: { cell: "lg:col-span-4" },
  ardon: { cell: "lg:col-span-7", media: "lg:min-h-72" },
  cvm: { cell: "lg:col-span-5", media: "lg:min-h-72" },
};

/** Primero el trabajo, luego los destacados y al final los demás. */
function mosaicOrder(lang: Locale): readonly Project[] {
  const work = getProjects(lang).filter((p) => p.fromJob);
  const more = getMoreProjects(lang).filter((p) => !p.fromJob);
  return [...work, ...getFeaturedProjects(lang), ...more];
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const lang = await readLocale(params);
  return {
    title: TEXT[lang].metaTitle,
    description: TEXT[lang].metaDescription,
    alternates: localeAlternates("/projects", lang),
  };
}

export default async function ProjectsPage({ params }: LocaleParams) {
  const lang = await readLocale(params);
  const t = TEXT[lang];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
      <h1 className="text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold">
        {t.title}
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground">
        {t.intro}
      </p>

      <StaggerContainer
        staggerChildren={0.07}
        className="mt-14 grid gap-6 md:grid-cols-2 md:grid-flow-row-dense lg:grid-cols-12"
      >
        {mosaicOrder(lang).map((project) => {
          const place = PLACEMENT[project.slug] ?? { cell: "lg:col-span-4" };
          return (
            <FadeIn key={project.slug} className={place.cell}>
              <ProjectCard
                project={project}
                lang={lang}
                lead={project.slug === "kairolink"}
                className="h-full"
                mediaClassName={place.media}
              />
            </FadeIn>
          );
        })}
      </StaggerContainer>
      <p className="mt-10 max-w-[65ch] text-sm text-muted-foreground">
        {PROJECTS_NOTE[lang]}
      </p>
    </div>
  );
}
