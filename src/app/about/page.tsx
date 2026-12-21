import type { Metadata } from "next";
import { BookOpen, GraduationCap, Route, Store } from "lucide-react";
import { education } from "@/data/experience";
import { siteConfig } from "@/lib/site-config";
import { Certifications } from "@/components/about/certifications";
import { ExperienceTimeline } from "@/components/about/experience-timeline";
import { PaperToScreen } from "@/components/about/paper-to-screen";
import { Portrait } from "@/components/about/portrait";
import { ProductLayers } from "@/components/about/product-layers";
import { ScrollText } from "@/components/about/scroll-text";
import { ContactCTA } from "@/components/home/contact-cta";
import { FadeIn, StaggerContainer } from "@/components/motion/fade-in";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Ingeniero de software full-stack en Chiapas, México. Experiencia, formación y certificaciones.",
};

const FACTS = [
  { label: "Vivo en", value: siteConfig.location },
  { label: "Trabajo en", value: "1 to 1 AI" },
  { label: "Estudié", value: education.degree },
] as const;

const PRINCIPLES = [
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
] as const;

const OUTSIDE = [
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
] as const;

const SECTION = "mx-auto max-w-6xl px-5 sm:px-6";
const TITLE =
  "text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance";

export default function AboutPage() {
  return (
    <>
      <section
        className={`${SECTION} grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16`}
      >
        <div>
          <h1 className="aparece text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.03] font-semibold text-balance">
            Me mueve convertir una idea en algo útil para alguien.
          </h1>
          <p
            className="aparece mt-7 max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: "120ms" }}
          >
            Soy José Alberto, ingeniero de software full-stack. A veces la idea
            es una plataforma con inteligencia artificial, y a veces es que un
            negocio deje de llevar sus cuentas en una libreta.
          </p>
          <dl
            className="aparece mt-9 grid gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-3"
            style={{ animationDelay: "240ms" }}
          >
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[15px] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Portrait />
      </section>

      <section className="border-y border-border bg-card">
        <div className={`${SECTION} py-24 sm:py-36`}>
          <ScrollText>
            Mi camino no fue en línea recta, y eso me enseñó algo que valoro
            mucho: aprender rápido y adaptarme a lo que cada reto necesita.
          </ScrollText>
        </div>
      </section>

      <section className={`${SECTION} pt-20 sm:pt-28`}>
        <FadeIn y={24}>
          <h2 className={TITLE}>Cómo trabajo</h2>
        </FadeIn>
        <StaggerContainer
          as="ul"
          className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10"
        >
          {PRINCIPLES.map((item) => (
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
          <h2 className={TITLE}>Experiencia laboral</h2>
        </FadeIn>
        <div className="mt-12">
          <ExperienceTimeline />
        </div>
      </section>

      <section
        className={`${SECTION} grid gap-10 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}
      >
        <FadeIn y={24} className="lg:sticky lg:top-24 lg:self-start">
          <h2 className={TITLE}>Formación</h2>
          <div className="mt-8 flex gap-4">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-brand-foreground"
            >
              <GraduationCap className="size-6" />
            </span>
            <div>
              <p className="text-xl font-semibold">{education.degree}</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                {education.school}
              </p>
              <p className="text-muted-foreground">
                {education.period}. {education.note}
              </p>
            </div>
          </div>
        </FadeIn>
        <div>
          <h3 className="mb-5 text-xl font-semibold lg:mt-3">
            Certificaciones
          </h3>
          <Certifications />
        </div>
      </section>

      <section className={`${SECTION} py-24 sm:py-32`}>
        <FadeIn y={24}>
          <h2 className={TITLE}>Cuando no estoy trabajando</h2>
        </FadeIn>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <StaggerContainer as="ul" className="space-y-9">
            {OUTSIDE.map(({ Icon, title, text }) => (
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

      <ContactCTA />
    </>
  );
}
