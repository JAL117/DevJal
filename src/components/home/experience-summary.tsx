import Link from "next/link";
import { education, experience } from "@/data/experience";
import { FadeIn } from "@/components/motion/fade-in";

export function ExperienceSummary() {
  return (
    <section
      id="experiencia"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28"
    >
      <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold">
        Experiencia laboral
      </h2>
      <ol className="mt-10 divide-y divide-border border-y border-border">
        {experience.map((job) => (
          <FadeIn
            as="li"
            y={24}
            key={job.company}
            className="grid gap-2 py-7 md:grid-cols-[15rem_1fr] md:gap-10"
          >
            <p className="text-muted-foreground">{job.period}</p>
            <div>
              <h3 className="text-xl font-semibold">{job.company}</h3>
              <p className="mt-0.5 text-muted-foreground">{job.role}</p>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-pretty">
                {job.summary}
              </p>
            </div>
          </FadeIn>
        ))}
        <FadeIn
          as="li"
          y={24}
          className="grid gap-2 py-7 md:grid-cols-[15rem_1fr] md:gap-10"
        >
          <p className="text-muted-foreground">{education.period}</p>
          <div>
            <h3 className="text-xl font-semibold">{education.school}</h3>
            <p className="mt-0.5 text-muted-foreground">
              {education.degree}. {education.note}
            </p>
          </div>
        </FadeIn>
      </ol>
      <Link
        href="/about"
        className="mt-8 inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
      >
        Ver el detalle de cada puesto
      </Link>
    </section>
  );
}
