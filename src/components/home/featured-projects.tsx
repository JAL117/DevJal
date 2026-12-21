import { getPersonalProjects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { PROJECTS_NOTE } from "@/components/projects/view-content";
import type { Locale } from "@/lib/i18n";

export function FeaturedProjects({ lang }: { lang: Locale }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
      <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
        {lang === "es" ? "Mis proyectos" : "My projects"}
      </h2>
      <div className="mt-10">
        <ProjectShowcase projects={getPersonalProjects(lang)} lang={lang} />
      </div>
      <p className="mt-10 text-sm text-muted-foreground">
        {PROJECTS_NOTE[lang]}
      </p>
    </section>
  );
}
