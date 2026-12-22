import Image from "next/image";
import Link from "next/link";
import { localeHref, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { actionClass } from "@/components/ui/action";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroLines } from "./hero-lines";

const TEXT = {
  es: {
    title: "Soy José Alberto y construyo productos con IA.",
    intro:
      "Ingeniero de software full-stack en Chiapas, México. Hoy desarrollo agentes de IA que atienden clientes por WhatsApp; antes, plataformas para escuelas y un optimizador para farmacias.",
    projects: "Ver mis proyectos",
    write: "Escríbeme",
    portrait:
      "José Alberto Morales, con lentes y sudadera azul, sonriendo de noche.",
    now: "Hoy en 1 to 1 AI",
    nowDetail: "Agentes de IA para WhatsApp",
  },
  en: {
    title: "I'm José Alberto, and I build AI products.",
    intro:
      "Full-stack software engineer in Chiapas, Mexico. Today I build AI agents that serve customers on WhatsApp; before that, platforms for schools and an optimizer for pharmacies.",
    projects: "See my projects",
    write: "Email me",
    portrait:
      "José Alberto Morales, wearing glasses and a blue hoodie, smiling at night.",
    now: "Now at 1 to 1 AI",
    nowDetail: "AI agents for WhatsApp",
  },
};

export function Hero({ lang }: { lang: Locale }) {
  const t = TEXT[lang];

  return (
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop>
        <HeroLines />
      </HeroBackdrop>
      <div className="mx-auto grid max-w-site items-center gap-14 px-5 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {/* En computadora la foto va grande a un lado; en pantallas chicas, el avatar. */}
          <span className="aparece mb-7 inline-block rounded-full bg-linear-to-br from-electric to-brand p-[3px] lg:hidden">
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
          <h1 className="max-w-[19ch] text-[clamp(2.5rem,6.8vw,5rem)] leading-[1.02] font-semibold text-balance lg:text-[clamp(3.25rem,5.2vw,4.5rem)]">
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
          <div className="aparece mt-8" style={{ animationDelay: "650ms" }}>
            <p className="max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
              {t.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localeHref("/projects", lang)}
                className={actionClass()}
              >
                {t.projects}
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className={actionClass({ variant: "secondary" })}
              >
                {t.write}
              </a>
            </div>
          </div>
        </div>
        <div className="relative mx-auto hidden w-full max-w-sm lg:block">
          <span aria-hidden className="brillo-retrato absolute -inset-14 -z-10" />
          <div className="retrato overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 shadow-brand/30 ring-white/10">
            <Image
              src="/jose-alberto/retrato.jpg"
              width={844}
              height={1055}
              alt={t.portrait}
              sizes="384px"
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full"
            />
          </div>
          {/* Ficha de vidrio sobre la foto: dónde trabaja hoy, el mismo dato del texto de arriba. */}
          <div
            className="vidrio aparece absolute -bottom-6 -left-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl shadow-black/25"
            style={{ animationDelay: "1100ms" }}
          >
            <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-electric" />
            <div>
              <p className="text-sm font-semibold">{t.now}</p>
              <p className="text-[13px] text-muted-foreground">{t.nowDetail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
