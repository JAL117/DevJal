import Link from "next/link";
import {
  education,
  experience,
  type Education,
  type Experience,
} from "@/data/experience";
import { localeHref, localize, type Locale } from "@/lib/i18n";

const TEXT = {
  es: {
    title: "Experiencia laboral",
    detail: "Ver el detalle de cada puesto",
    earlyPeriod: "2023 a 2024",
    earlyTitle: "Primeros trabajos",
    earlyRoles: "Front-end en CVM y en Ardon, Carnes & Grill; QA en SWITCH Tecnologías.",
  },
  en: {
    title: "Work experience",
    detail: "See the details of each job",
    earlyPeriod: "2023 to 2024",
    earlyTitle: "First jobs",
    earlyRoles: "Front-end at CVM and at Ardon, Carnes & Grill; QA at SWITCH Tecnologías.",
  },
};

export function ExperienceSummary({ lang }: { lang: Locale }) {
  const t = TEXT[lang];
  const jobs = localize<readonly Experience[]>(experience, lang);
  // Los primeros trabajos van juntos en una fila; el detalle está en «Sobre mí».
  const recent = jobs.filter((job) => !job.early);
  const school = localize<Education>(education, lang);

  return (
    <section
      id="experiencia"
      className="mx-auto max-w-site px-5 py-20 sm:px-6 sm:py-28"
    >
      <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold">
        {t.title}
      </h2>
      <ol className="mt-10 divide-y divide-border border-y border-border">
        {recent.map((job) => (
          <li key={job.company} className="grid gap-2 py-7 md:grid-cols-[15rem_1fr] md:gap-10">
            <p className="text-muted-foreground">{job.period}</p>
            <div>
              <h3 className="text-xl font-semibold">{job.company}</h3>
              <p className="mt-0.5 text-muted-foreground">{job.role}</p>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-pretty">
                {job.summary}
              </p>
            </div>
          </li>
        ))}
        <li className="grid gap-2 py-7 md:grid-cols-[15rem_1fr] md:gap-10">
          <p className="text-muted-foreground">{t.earlyPeriod}</p>
          <div>
            <h3 className="text-xl font-semibold">{t.earlyTitle}</h3>
            <p className="mt-0.5 text-muted-foreground">{t.earlyRoles}</p>
          </div>
        </li>
        <li className="grid gap-2 py-7 md:grid-cols-[15rem_1fr] md:gap-10">
          <p className="text-muted-foreground">{school.period}</p>
          <div>
            <h3 className="text-xl font-semibold">{school.school}</h3>
            <p className="mt-0.5 text-muted-foreground">
              {school.degree}. {school.note}
            </p>
          </div>
        </li>
      </ol>
      <Link
        href={localeHref("/about", lang)}
        className="mt-8 inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
      >
        {t.detail}
      </Link>
    </section>
  );
}
