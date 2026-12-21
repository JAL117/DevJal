import type { Metadata } from "next";
import { jobProjects, personalProjects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { ProjectList } from "@/components/projects/project-list";
import { PROJECTS_NOTE } from "@/components/projects/view-content";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Proyectos de educación, machine learning, seguridad y optimización.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-28">
      <h1 className="text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold">
        Mis proyectos
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground">
        Dos plataformas para escuelas y un optimizador para farmacias. Cada uno
        empezó con un problema concreto.
      </p>

      <div className="mt-14">
        <ProjectShowcase projects={personalProjects} />
        <p className="mt-10 text-sm text-muted-foreground">{PROJECTS_NOTE}</p>
      </div>

      <section className="mt-20 sm:mt-28">
        <h2 className="text-3xl font-semibold">En mi trabajo</h2>
        <div className="mt-8">
          <ProjectList projects={jobProjects} />
        </div>
      </section>
    </div>
  );
}
