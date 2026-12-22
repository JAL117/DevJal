import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/data/projects";
import { SceneTeaser } from "@/components/one-to-one/scene-teaser";
import { localeHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./project-cover";
import { coverLayers } from "./view-content";

const TEXT = {
  es: {
    atWork: "En mi trabajo",
    mockup: "Maqueta hecha para este portafolio, con datos inventados.",
    next: "Siguiente proyecto",
  },
  en: {
    atWork: "At work",
    mockup: "Mock-up made for this portfolio, with made-up data.",
    next: "Next project",
  },
};

export function TechChips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border px-2.5 py-0.5 text-[13px] text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

type ProjectCardProps = {
  project: Project;
  lang: Locale;
  /** La tarjeta principal del mosaico: más grande, con sus datos clave. */
  lead?: boolean;
  /** Lugar en la cuadrícula. */
  className?: string;
  /** Alto mínimo de la imagen. */
  mediaClassName?: string;
};

/**
 * Una tarjeta del mosaico: arriba la imagen, que crece para que la fila mida lo mismo, y abajo el texto, siempre en el
 * mismo lugar. Cambia el tamaño, no la estructura.
 */
export function ProjectCard({
  project,
  lang,
  lead = false,
  className,
  mediaClassName,
}: ProjectCardProps) {
  const t = TEXT[lang];

  let media;
  if (project.productDemo) {
    media = <SceneTeaser />;
  } else if (project.featured) {
    media = (
      <div className="flex flex-1 items-center px-6 py-7 sm:px-10 sm:py-8">
        <ProjectCover
          slug={project.slug}
          variant="stack"
          emphasis={lead}
          layers={coverLayers(project, {
            sizes: "(min-width: 1024px) 50vw, 92vw",
            decorative: true,
          })}
          className="w-full"
        />
      </div>
    );
  } else {
    media = (
      <ProjectCover
        slug={project.slug}
        variant="swap"
        layers={coverLayers(project, {
          sizes: "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 92vw",
          decorative: true,
        })}
        className="absolute inset-0 aspect-auto rounded-none bg-transparent ring-0"
      />
    );
  }

  return (
    <Link
      href={localeHref(`/projects/${project.slug}`, lang)}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card outline-none transition-[border-color,translate] duration-300 ease-out hover:-translate-y-1 hover:border-brand focus-visible:-translate-y-1 focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex min-h-56 flex-1 overflow-hidden border-b border-border bg-secondary/60",
          mediaClassName,
        )}
      >
        {media}
      </div>
      <div className="p-6 sm:p-7">
        {project.fromJob ? (
          <p className="mb-3 text-sm font-medium text-electric">{t.atWork}</p>
        ) : null}
        <p className="text-sm text-muted-foreground tabular-nums">
          {project.year}
        </p>
        {/* El título viaja hasta el encabezado de su página. */}
        <ViewTransition name={`proyecto-${project.slug}`}>
          <h3
            className={cn(
              "mt-1 font-semibold text-balance underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-electric group-focus-visible:decoration-electric",
              lead ? "text-3xl" : "text-xl sm:text-2xl",
            )}
          >
            {project.title}
          </h3>
        </ViewTransition>
        <p className="mt-1 text-[15px] text-muted-foreground">{project.role}</p>
        <p
          className={cn(
            "mt-4 max-w-[60ch] leading-relaxed text-pretty",
            !lead && "line-clamp-2",
          )}
        >
          {project.summary}
        </p>
        {lead && project.highlights ? (
          <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-3">
            {project.highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="mt-0.5 font-medium text-pretty">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-5">
          <TechChips items={project.stack.slice(0, lead ? 5 : 3)} />
        </div>
        {project.productDemo ? (
          <p className="mt-4 text-sm text-muted-foreground">{t.mockup}</p>
        ) : null}
      </div>
    </Link>
  );
}

/** Al final de la página de un proyecto: invita al siguiente, con su imagen. */
export function NextProjectCard({
  project,
  lang,
}: {
  project: Project;
  lang: Locale;
}) {
  const t = TEXT[lang];
  const layers = coverLayers(project, {
    sizes: "(min-width: 768px) 320px, 92vw",
    decorative: true,
  });

  return (
    <Link
      href={localeHref(`/projects/${project.slug}`, lang)}
      className="group mt-20 grid items-center gap-6 border-t border-border pt-8 sm:mt-28 md:grid-cols-[1fr_20rem]"
    >
      <div>
        <span className="text-muted-foreground">{t.next}</span>
        <ViewTransition name={`proyecto-${project.slug}`}>
          <span className="mt-1 block text-2xl font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-electric group-focus-visible:decoration-electric sm:text-3xl">
            {project.title}
          </span>
        </ViewTransition>
        <span className="mt-2 line-clamp-2 block max-w-[55ch] leading-relaxed text-muted-foreground">
          {project.summary}
        </span>
      </div>
      <ProjectCover
        slug={project.slug}
        variant="swap"
        layers={layers}
        className="transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
      />
    </Link>
  );
}
