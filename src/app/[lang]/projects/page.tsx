import type { Metadata } from "next";
import { getJobProjects, getPersonalProjects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { ProjectList } from "@/components/projects/project-list";
import { PROJECTS_NOTE } from "@/components/projects/view-content";
import { localeAlternates } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/locale-params";

const TEXT = {
  es: {
    metaTitle: "Proyectos",
    metaDescription:
      "Proyectos de educación, machine learning, seguridad, optimización y sistemas para negocios.",
    title: "Mis proyectos",
    intro:
      "Dos plataformas para escuelas, un optimizador para farmacias y dos sistemas para negocios: el cobro de una financiera y las comandas de un restaurante. Cada uno empezó con un problema concreto.",
    atWork: "En mi trabajo",
  },
  en: {
    metaTitle: "Projects",
    metaDescription:
      "Projects in education, machine learning, security, optimization and business systems.",
    title: "My projects",
    intro:
      "Two platforms for schools, an optimizer for pharmacies and two business systems: collections for a lender and orders for a restaurant. Each one started with a specific problem.",
    atWork: "At work",
  },
};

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

      <div className="mt-14">
        <ProjectShowcase projects={getPersonalProjects(lang)} lang={lang} />
        <p className="mt-10 text-sm text-muted-foreground">
          {PROJECTS_NOTE[lang]}
        </p>
      </div>

      <section className="mt-20 sm:mt-28">
        <h2 className="text-3xl font-semibold">{t.atWork}</h2>
        <div className="mt-8">
          <ProjectList projects={getJobProjects(lang)} lang={lang} />
        </div>
      </section>
    </div>
  );
}
