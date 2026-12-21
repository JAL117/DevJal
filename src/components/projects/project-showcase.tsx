import Link from "next/link";
import type { Project } from "@/data/projects";
import { FadeIn } from "@/components/motion/fade-in";
import { localeHref, type Locale } from "@/lib/i18n";
import { ProjectGallery } from "./project-gallery";
import { galleryItems } from "./view-content";

export function ProjectShowcase({
  projects,
  lang,
}: {
  projects: readonly Project[];
  lang: Locale;
}) {
  return (
    <ul className="space-y-16 sm:space-y-20">
      {projects.map((project) => (
        <li key={project.slug}>
          <FadeIn y={24}>
            <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr_auto] lg:items-end lg:gap-12">
              <div>
                <p className="text-muted-foreground tabular-nums">
                  {project.year}
                </p>
                <h3 className="mt-1 text-3xl font-semibold">{project.title}</h3>
              </div>
              <p className="max-w-[58ch] leading-relaxed text-pretty text-muted-foreground">
                {project.summary}
              </p>
              <Link
                href={localeHref(`/projects/${project.slug}`, lang)}
                className="inline-flex h-11 w-fit items-center rounded-xl border border-border bg-card px-4 font-medium transition-colors hover:border-brand hover:bg-accent"
              >
                {lang === "es" ? "Ver el proyecto" : "See the project"}
                <span className="sr-only">: {project.title}</span>
              </Link>
            </div>
          </FadeIn>
          {project.views ? (
            <div className="mt-3">
              <ProjectGallery
                layout="strip"
                project={project.title}
                items={galleryItems(project.views)}
              />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
