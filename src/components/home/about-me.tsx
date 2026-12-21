import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { localeHref, type Locale } from "@/lib/i18n";

const TEXT = {
  es: {
    title: "Primero entiendo el problema",
    work: "Me interesa más entender bien lo que hay que resolver que escoger las herramientas de moda. He trabajado en web, móvil, datos, machine learning y agentes de IA, y en cada cambio aprendí a moverme rápido y a adaptarme a lo que tocaba.",
    offWork:
      "Cuando no estoy construyendo, aprendo sobre algoritmos de optimización, leo sobre diseño de sistemas o ayudo a algún negocio local a digitalizar algo que todavía se hace en papel.",
    more: "Conocer más sobre mí",
  },
  en: {
    title: "First, I understand the problem",
    work: "I care more about really understanding what needs solving than about picking the trendy tools. I've worked on web, mobile, data, machine learning and AI agents, and every change taught me to move fast and adapt to what was needed.",
    offWork:
      "When I'm not building, I'm learning about optimization algorithms, reading about system design or helping a local business digitize something it still does on paper.",
    more: "More about me",
  },
};

export function AboutMe({ lang }: { lang: Locale }) {
  const t = TEXT[lang];

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <FadeIn y={24}>
        <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
          {t.title}
        </h2>
      </FadeIn>
      <FadeIn
        y={24}
        className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground"
      >
        <p>{t.work}</p>
        <p>{t.offWork}</p>
        <Link
          href={localeHref("/about", lang)}
          className="inline-block font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
        >
          {t.more}
        </Link>
      </FadeIn>
    </section>
  );
}
