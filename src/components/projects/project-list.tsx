import Link from "next/link";
import type { Project } from "@/data/projects";
import { localeHref, type Locale } from "@/lib/i18n";

export function ProjectList({
  projects,
  lang,
}: {
  projects: readonly Project[];
  lang: Locale;
}) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={localeHref(`/projects/${project.slug}`, lang)}
            className="group grid gap-3 py-8 md:grid-cols-[15rem_1fr] md:gap-10"
          >
            <div>
              <h3 className="text-xl font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-electric">
                {project.title}
              </h3>
              <p className="mt-1 text-muted-foreground">{project.year}</p>
            </div>
            <div>
              <p className="max-w-[65ch] text-lg leading-relaxed text-pretty">
                {project.summary}
              </p>
              <p className="mt-3 text-[15px] text-muted-foreground">
                {project.stack.slice(0, 5).join(", ")}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
