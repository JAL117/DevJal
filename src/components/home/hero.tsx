import Image from "next/image";
import Link from "next/link";
import { localeHref, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { HeroLines } from "./hero-lines";

const TEXT = {
  es: {
    title: "Soy José Alberto y construyo productos con IA.",
    intro:
      "Ingeniero de software full-stack en Chiapas, México. Hoy desarrollo agentes de IA que atienden clientes por WhatsApp; antes, plataformas para escuelas y un optimizador para farmacias.",
    projects: "Ver mis proyectos",
    write: "Escríbeme",
  },
  en: {
    title: "I'm José Alberto, and I build AI products.",
    intro:
      "Full-stack software engineer in Chiapas, Mexico. Today I build AI agents that serve customers on WhatsApp; before that, platforms for schools and an optimizer for pharmacies.",
    projects: "See my projects",
    write: "Email me",
  },
};

export function Hero({ lang }: { lang: Locale }) {
  const t = TEXT[lang];

  return (
    <section className="relative isolate overflow-hidden">
      <HeroLines />
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24">
        <span className="aparece mb-7 inline-block rounded-full bg-linear-to-br from-electric to-brand p-[3px]">
          <Image
            src="/jose-alberto/avatar.jpg"
            width={480}
            height={480}
            alt="José Alberto Morales"
            sizes="96px"
            loading="eager"
            className="size-20 rounded-full border-4 border-background sm:size-24"
          />
        </span>
        <h1 className="max-w-[19ch] text-[clamp(2.5rem,6.8vw,5rem)] leading-[1.02] font-semibold text-balance">
          {t.title.split(" ").map((word, i) => (
            <span key={i}>
              <span
                className="palabra inline-block"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <div
          className="aparece mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          style={{ animationDelay: "650ms" }}
        >
          <p className="max-w-[56ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
            {t.intro}
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href={localeHref("/projects", lang)}
              className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-medium text-brand-foreground transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
            >
              {t.projects}
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-5 font-medium transition-[transform,background-color] duration-200 hover:scale-[1.04] hover:bg-accent active:scale-[0.98]"
            >
              {t.write}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
