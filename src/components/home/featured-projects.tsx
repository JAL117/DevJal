import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects, getProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { PROJECTS_NOTE } from "@/components/projects/view-content";
import { localeHref, type Locale } from "@/lib/i18n";

const TEXT = {
  es: {
    title: "Mis proyectos",
    all: (n: number) => `Ver los ${n} proyectos`,
  },
  en: {
    title: "My projects",
    all: (n: number) => `See all ${n} projects`,
  },
};

/** Los tres destacados en mosaico: el principal a la izquierda, ocupando dos filas, y los otros dos a su lado. */
export function FeaturedProjects({ lang }: { lang: Locale }) {
  const t = TEXT[lang];
  const [lead, ...rest] = getFeaturedProjects(lang);

  return (
    <section className="mx-auto max-w-site px-5 pb-20 sm:px-6 sm:pb-28">
      <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
        {t.title}
      </h2>
      {/* Sin fundido de entrada: la portada que regresa de la página del proyecto tiene que caer en una tarjeta visible. */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        <ProjectCard
          project={lead}
          lang={lang}
          lead
          className="md:col-span-2 lg:col-span-7 lg:row-span-2"
        />
        {rest.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            lang={lang}
            className="lg:col-span-5"
          />
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <Link
          href={localeHref("/projects", lang)}
          className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 font-medium transition-colors hover:border-brand hover:bg-accent"
        >
          {t.all(getProjects(lang).length)}
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
        <p className="max-w-[60ch] text-sm text-muted-foreground sm:text-right">
          {PROJECTS_NOTE[lang]}
        </p>
      </div>
    </section>
  );
}
