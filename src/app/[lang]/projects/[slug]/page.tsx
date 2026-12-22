import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, getProjects, type Project } from "@/data/projects";
import { HowItWorks } from "@/components/one-to-one/how-it-works";
import { ProductDemo } from "@/components/one-to-one/product-demo";
import { NextProjectCard } from "@/components/projects/project-card";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectViewer } from "@/components/projects/project-viewer";
import {
  PROJECTS_NOTE,
  coverLayers,
  galleryItems,
} from "@/components/projects/view-content";
import { DEFAULT_LOCALE, localeAlternates, localeHref } from "@/lib/i18n";
import { readLocale } from "@/lib/locale-params";

type RouteParams = {
  params: Promise<{ lang: string; slug: string }>;
};

const TEXT = {
  es: {
    all: "Todos los proyectos",
    year: "Año",
    role: "Rol",
    stack: "Tecnologías",
    demo: "Probar la demo",
    code: "Ver el código en GitHub",
    howItWorks: "Cómo funciona",
    screens: "Pantallas",
  },
  en: {
    all: "All projects",
    year: "Year",
    role: "Role",
    stack: "Technologies",
    demo: "Try the demo",
    code: "See the code on GitHub",
    howItWorks: "How it works",
    screens: "Screens",
  },
};

/** Lo que va entre comillas invertidas en los textos se muestra como código. */
function withInlineCode(text: string) {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] text-foreground"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );
}

const SECTION_TITLE =
  "text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.12] font-semibold text-balance";

function Sections({ list }: { list: Project["sections"] }) {
  if (list.length === 0) return null;
  return (
    <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
      {list.map((section) => (
        <section key={section.title}>
          <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={SECTION_TITLE}>{section.title}</h2>
            <div className="max-w-[65ch] space-y-5 text-[17px] leading-relaxed text-pretty text-muted-foreground">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{withInlineCode(paragraph)}</p>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return getProjects(DEFAULT_LOCALE).map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: RouteParams,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const lang = await readLocale(params);
  const { slug } = await params;
  const project = getProjectBySlug(slug, lang);
  if (!project) notFound();
  const { openGraph } = await parent;
  return {
    title: project.title,
    description: project.summary,
    alternates: localeAlternates(`/projects/${slug}`, lang),
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      // Al definir `openGraph` se pierde la imagen del sitio: se vuelve a poner.
      images: openGraph?.images,
    },
  };
}

export default async function ProjectPage({ params }: RouteParams) {
  const lang = await readLocale(params);
  const { slug } = await params;
  const project = getProjectBySlug(slug, lang);
  if (!project) notFound();

  const t = TEXT[lang];
  const projects = getProjects(lang);
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const items = project.views ? galleryItems(project.views) : null;

  const article = (
    <article className="mx-auto max-w-site px-5 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28">
      <Link
        href={localeHref("/projects", lang)}
        className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden
        />
        {t.all}
      </Link>

      <header className="mt-10">
        <ViewTransition name={`proyecto-${project.slug}`}>
          <p className="text-lg font-semibold text-brand">{project.title}</p>
        </ViewTransition>
        <h1 className="mt-3 max-w-[24ch] text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.05] font-semibold text-balance">
          {project.hero.headline}
        </h1>
        <p className="mt-7 max-w-[65ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
          {project.hero.lede}
        </p>
      </header>

      {/* Lo primero que se ve del proyecto es el proyecto. */}
      <div className="mt-12 sm:mt-14">
        {project.productDemo ? (
          <ProductDemo />
        ) : (
          <ProjectCover
            slug={project.slug}
            variant="stack"
            zoomable
            layers={coverLayers(project, {
              // El contenido llega a 1440 px menos sus márgenes de 24 px.
              sizes: "(min-width: 1440px) 1392px, 96vw",
              preload: true,
            })}
          />
        )}
      </div>

      <dl className="mt-14 grid gap-x-10 gap-y-6 border-y border-border py-7 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: t.year, value: project.year },
          { label: t.role, value: project.role },
          ...(project.highlights ?? []),
          { label: t.stack, value: project.stack.join(", ") },
        ].map((item) => (
          <div key={item.label}>
            <dt className="text-[15px] text-muted-foreground">{item.label}</dt>
            <dd className="mt-1 font-medium text-pretty">{item.value}</dd>
          </div>
        ))}
      </dl>

      {project.links?.demo || project.links?.repo ? (
        <div className="mt-7 flex flex-wrap gap-3">
          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-5 font-medium text-brand-foreground transition-colors hover:bg-brand/85"
            >
              {t.demo}
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          ) : null}
          {project.links.repo ? (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-5 font-medium transition-colors hover:bg-accent"
            >
              {t.code}
            </a>
          ) : null}
        </div>
      ) : null}

      <Sections list={project.sections.slice(0, 2)} />

      {project.productDemo ? (
        <section className="mt-20 sm:mt-28">
          <h2 className={SECTION_TITLE}>{t.howItWorks}</h2>
          <div className="mt-10">
            <HowItWorks />
          </div>
        </section>
      ) : null}

      {items ? (
        <section className="mt-20 sm:mt-28">
          <h2 className={SECTION_TITLE}>{t.screens}</h2>
          <div className="mt-10">
            <ProjectGallery items={items} />
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            {PROJECTS_NOTE[lang]} {project.viewsNote}
          </p>
        </section>
      ) : null}

      <Sections list={project.sections.slice(2)} />

      <NextProjectCard project={nextProject} lang={lang} />
    </article>
  );

  return items ? (
    <ProjectViewer items={items} project={project.title}>
      {article}
    </ProjectViewer>
  ) : (
    article
  );
}
