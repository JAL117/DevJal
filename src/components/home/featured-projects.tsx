import { personalProjects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/project-showcase";
import { PROJECTS_NOTE } from "@/components/projects/view-content";

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
      <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
        Mis proyectos
      </h2>
      <div className="mt-10">
        <ProjectShowcase projects={personalProjects} />
      </div>
      <p className="mt-10 text-sm text-muted-foreground">{PROJECTS_NOTE}</p>
    </section>
  );
}
