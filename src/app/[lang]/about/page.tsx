import type { Metadata } from "next";
import { BookOpen, GraduationCap, Route, Store } from "lucide-react";
import { education, type Education } from "@/data/experience";
import { localeAlternates, localize } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/locale-params";
import { siteConfig } from "@/lib/site-config";
import { Certifications } from "@/components/about/certifications";
import { ExperienceTimeline } from "@/components/about/experience-timeline";
import { PaperToScreen } from "@/components/about/paper-to-screen";
import { Portrait } from "@/components/about/portrait";
import { ProductLayers } from "@/components/about/product-layers";
import { ScrollText } from "@/components/about/scroll-text";
import { ContactCTA } from "@/components/home/contact-cta";
import { FadeIn, StaggerContainer } from "@/components/motion/fade-in";

const TEXT = {
  es: {
    metaTitle: "Sobre mí",
    metaDescription:
      "Ingeniero de software full-stack en Chiapas, México. Experiencia, formación y certificaciones.",
    title: "Me mueve convertir una idea en algo útil para alguien.",
    intro:
      "Soy José Alberto, ingeniero de software full-stack. A veces la idea es una plataforma con inteligencia artificial, y a veces es que un negocio deje de llevar sus cuentas en una libreta.",
    livesIn: "Vivo en",
    worksAt: "Trabajo en",
    studied: "Estudié",
    path: "Mi camino no fue en línea recta, y eso me enseñó algo que valoro mucho: aprender rápido y adaptarme a lo que cada reto necesita.",
    howIWork: "Cómo trabajo",
    principles: [
      {
        title: "Primero el problema",
        text: "Me gusta razonarlo antes de tocar el teclado. Entender bien qué hay que resolver pesa más que la herramienta de moda.",
      },
      {
        title: "Código que se entiende",
        text: "Lo escribo para que el equipo pueda leerlo dentro de seis meses sin tener que descifrarlo.",
      },
      {
        title: "De principio a fin",
        text: "Me siento cómodo en todas las capas de un producto, así que puedo llevar una idea completa hasta que alguien la usa.",
      },
    ],
    experience: "Experiencia laboral",
    education: "Formación",
    certifications: "Certificaciones",
    offWork: "Cuando no estoy trabajando",
    outside: [
      {
        Icon: Route,
        title: "Algoritmos de optimización",
        text: "Me gusta aprender cómo encontrar la mejor opción entre miles.",
      },
      {
        Icon: BookOpen,
        title: "Diseño de sistemas",
        text: "Leo sobre cómo se construyen las plataformas que aguantan a mucha gente.",
      },
      {
        Icon: Store,
        title: "Negocios locales",
        text: "Ayudo a digitalizar lo que todavía se lleva en papel.",
      },
    ],
  },
  en: {
    metaTitle: "About me",
    metaDescription:
      "Full-stack software engineer in Chiapas, Mexico. Experience, education and certifications.",
    title: "What drives me is turning an idea into something useful for someone.",
    intro:
      "I'm José Alberto, a full-stack software engineer. Sometimes the idea is a platform with artificial intelligence, and sometimes it's helping a business stop keeping its accounts in a notebook.",
    livesIn: "I live in",
    worksAt: "I work at",
    studied: "I studied",
    path: "My path wasn't a straight line, and that taught me something I value a lot: learning fast and adapting to what each challenge needs.",
    howIWork: "How I work",
    principles: [
      {
        title: "The problem comes first",
        text: "I like to think it through before touching the keyboard. Understanding what needs solving matters more than the trendy tool.",
      },
      {
        title: "Code people understand",
        text: "I write it so the team can read it six months from now without having to decipher it.",
      },
      {
        title: "From start to finish",
        text: "I'm comfortable in every layer of a product, so I can take an idea all the way until someone is using it.",
      },
    ],
    experience: "Work experience",
    education: "Education",
    certifications: "Certifications",
    offWork: "When I'm not working",
    outside: [
      {
        Icon: Route,
        title: "Optimization algorithms",
        text: "I enjoy learning how to find the best option among thousands.",
      },
      {
        Icon: BookOpen,
        title: "System design",
        text: "I read about how platforms that serve a lot of people are built.",
      },
      {
        Icon: Store,
        title: "Local businesses",
        text: "I help them digitize what they still keep on paper.",
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const lang = await readLocale(params);
  return {
    title: TEXT[lang].metaTitle,
    description: TEXT[lang].metaDescription,
    alternates: localeAlternates("/about", lang),
  };
}

const SECTION = "mx-auto max-w-6xl px-5 sm:px-6";
const TITLE =
  "text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance";

export default async function AboutPage({ params }: LocaleParams) {
  const lang = await readLocale(params);
  const t = TEXT[lang];
  const school = localize<Education>(education, lang);
  const facts = [
    { label: t.livesIn, value: siteConfig.location[lang] },
    { label: t.worksAt, value: "1 to 1 AI" },
    { label: t.studied, value: school.degree },
  ];

  return (
    <>
      <section
        className={`${SECTION} grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16`}
      >
        <div>
          <h1 className="aparece text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.03] font-semibold text-balance">
            {t.title}
          </h1>
          <p
            className="aparece mt-7 max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: "120ms" }}
          >
            {t.intro}
          </p>
          <dl
            className="aparece mt-9 grid gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-3"
            style={{ animationDelay: "240ms" }}
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[15px] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Portrait lang={lang} />
      </section>

      <section className="border-y border-border bg-card">
        <div className={`${SECTION} py-24 sm:py-36`}>
          <ScrollText>{t.path}</ScrollText>
        </div>
      </section>

      <section className={`${SECTION} pt-20 sm:pt-28`}>
        <FadeIn y={24}>
          <h2 className={TITLE}>{t.howIWork}</h2>
        </FadeIn>
        <StaggerContainer
          as="ul"
          className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10"
        >
          {t.principles.map((item) => (
            <FadeIn as="li" y={24} key={item.title}>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2.5 leading-relaxed text-pretty text-muted-foreground">
                {item.text}
              </p>
            </FadeIn>
          ))}
        </StaggerContainer>
        <div className="mt-14 sm:mt-20">
          <ProductLayers />
        </div>
      </section>

      <section className={`${SECTION} pt-24 sm:pt-32`}>
        <FadeIn y={24}>
          <h2 className={TITLE}>{t.experience}</h2>
        </FadeIn>
        <div className="mt-12">
          <ExperienceTimeline />
        </div>
      </section>

      <section
        className={`${SECTION} grid gap-10 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}
      >
        <FadeIn y={24} className="lg:sticky lg:top-24 lg:self-start">
          <h2 className={TITLE}>{t.education}</h2>
          <div className="mt-8 flex gap-4">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-brand-foreground"
            >
              <GraduationCap className="size-6" />
            </span>
            <div>
              <p className="text-xl font-semibold">{school.degree}</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                {school.school}
              </p>
              <p className="text-muted-foreground">
                {school.period}. {school.note}
              </p>
            </div>
          </div>
        </FadeIn>
        <div>
          <h3 className="mb-5 text-xl font-semibold lg:mt-3">
            {t.certifications}
          </h3>
          <Certifications />
        </div>
      </section>

      <section className={`${SECTION} py-24 sm:py-32`}>
        <FadeIn y={24}>
          <h2 className={TITLE}>{t.offWork}</h2>
        </FadeIn>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <StaggerContainer as="ul" className="space-y-9">
            {t.outside.map(({ Icon, title, text }) => (
              <FadeIn as="li" y={24} key={title} className="flex gap-5">
                <Icon
                  className="mt-0.5 size-7 shrink-0 text-brand"
                  strokeWidth={1.6}
                  aria-hidden
                />
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-1.5 max-w-[48ch] leading-relaxed text-pretty text-muted-foreground">
                    {text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </StaggerContainer>
          <FadeIn y={28}>
            <PaperToScreen />
          </FadeIn>
        </div>
      </section>

      <ContactCTA lang={lang} />
    </>
  );
}
