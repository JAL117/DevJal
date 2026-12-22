import { Database, MessagesSquare, PanelsTopLeft, Sparkles } from "lucide-react";
import { TECH_LOGOS } from "@/components/icons/tech-logos";
import { localize, type Locale, type Localizable } from "@/lib/i18n";

type Group = { label: string; items: string };

const TEXT = {
  es: {
    title: "Con qué trabajo",
    daily: "Lo que uso todos los días en 1 to 1 AI.",
    logos: "Mis tecnologías principales",
    alsoTitle: "También he trabajado con",
    alsoNote:
      "Las conozco y las he usado en proyectos, aunque no son lo que uso a diario.",
  },
  en: {
    title: "What I work with",
    daily: "What I use every day at 1 to 1 AI.",
    logos: "My main technologies",
    alsoTitle: "I've also worked with",
    alsoNote:
      "I know them and have used them in projects, though they're not what I use day to day.",
  },
};

/** Lo de todos los días. */
const DAILY: Localizable<readonly Group[]> = [
  {
    label: { es: "Interfaz", en: "Interface" },
    items: "Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Tiptap",
  },
  {
    label: { es: "Datos y servidor", en: "Data and server" },
    items: {
      es: "Supabase, PostgreSQL con RLS, Node.js, Vercel, Stripe, Upstash QStash",
      en: "Supabase, PostgreSQL with RLS, Node.js, Vercel, Stripe, Upstash QStash",
    },
  },
  {
    label: { es: "IA", en: "AI" },
    items: {
      es: "Vercel AI SDK, Claude, Gemini, MCP, prompt caching, visión y transcripción",
      en: "Vercel AI SDK, Claude, Gemini, MCP, prompt caching, vision and transcription",
    },
  },
  {
    label: { es: "Mensajería", en: "Messaging" },
    items: {
      es: "WhatsApp Cloud API, colas con reintentos, tiempo real, FFmpeg",
      en: "WhatsApp Cloud API, queues with retries, real time, FFmpeg",
    },
  },
];

/** Lo que conozco de proyectos, según mis repos de GitHub. */
const ALSO: Localizable<readonly Group[]> = [
  {
    label: { es: "Lenguajes", en: "Languages" },
    items: "Python, Java, Go, Kotlin, Dart, SQL",
  },
  {
    label: { es: "Móvil", en: "Mobile" },
    items: {
      es: "Flutter, Kotlin con Jetpack Compose, Firebase",
      en: "Flutter, Kotlin with Jetpack Compose, Firebase",
    },
  },
  {
    label: { es: "Backend", en: "Backend" },
    items: {
      es: "Express, NestJS, GraphQL con Apollo, Socket.io, RabbitMQ",
      en: "Express, NestJS, GraphQL with Apollo, Socket.io, RabbitMQ",
    },
  },
  {
    label: { es: "Arquitectura", en: "Architecture" },
    items: {
      es: "Hexagonal, DDD, orientada a eventos y microservicios",
      en: "Hexagonal, DDD, event-driven and microservices",
    },
  },
  {
    label: { es: "Bases de datos", en: "Databases" },
    items: "MySQL, MongoDB, SQLite",
  },
  {
    label: { es: "Datos e IA", en: "Data and AI" },
    items: {
      es: "pandas, NumPy, scikit-learn, Jupyter, redes neuronales, algoritmos genéticos",
      en: "pandas, NumPy, scikit-learn, Jupyter, neural networks, genetic algorithms",
    },
  },
  {
    label: { es: "Escritorio", en: "Desktop" },
    items: {
      es: "JavaFX, Fyne (Go) y tkinter (Python)",
      en: "JavaFX, Fyne (Go) and tkinter (Python)",
    },
  },
  {
    label: "Frontend",
    items: "Material UI, Bootstrap, Vite, Chart.js",
  },
  {
    label: { es: "Pruebas", en: "Testing" },
    items: "Jest, JUnit",
  },
];

/** Un ícono por grupo, en el mismo orden que `DAILY`. */
const DAILY_ICONS = [PanelsTopLeft, Database, Sparkles, MessagesSquare] as const;

const TILE = "rounded-3xl border border-border bg-card p-7 sm:p-8";

/** En bento: la tarjeta principal con los logos ocupa dos filas; cada grupo de todos los días, una tarjeta. */
export function StackStrip({ lang }: { lang: Locale }) {
  const t = TEXT[lang];

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-site px-5 py-20 sm:px-6 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          <div className={`${TILE} flex flex-col md:col-span-2 lg:col-span-4 lg:row-span-2`}>
            <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
              {t.title}
            </h2>
            <p className="mt-3 text-muted-foreground">{t.daily}</p>
            {/* Los logos van al fondo de la tarjeta: arriba el título, abajo con qué. */}
            <ul aria-label={t.logos} className="mt-8 flex flex-wrap gap-x-2.5 gap-y-4 lg:mt-auto lg:pt-8">
              {TECH_LOGOS.map((logo) => (
                <li key={logo.name} className="group flex w-14 flex-col items-center gap-2">
                  <span className="grid size-14 place-items-center rounded-2xl border border-border bg-background text-muted-foreground transition-colors duration-200 group-hover:border-brand group-hover:text-foreground">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="size-6 fill-current transition-transform duration-300 group-hover:scale-110"
                    >
                      <path d={logo.path} />
                    </svg>
                  </span>
                  <span className="text-xs text-muted-foreground">{logo.name}</span>
                </li>
              ))}
            </ul>
          </div>
          {localize<readonly Group[]>(DAILY, lang).map((group, i) => {
            const Icon = DAILY_ICONS[i % DAILY_ICONS.length];
            return (
              <div key={group.label} className={`${TILE} lg:col-span-4`}>
                <span className="grid size-11 place-items-center rounded-xl bg-brand-muted text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{group.label}</h3>
                <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">
                  {group.items}
                </p>
              </div>
            );
          })}
          <div
            className={`${TILE} grid gap-6 md:col-span-2 lg:col-span-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}
          >
            <div>
              <h3 className="text-2xl font-semibold">{t.alsoTitle}</h3>
              <p className="mt-3 max-w-[40ch] leading-relaxed text-pretty text-muted-foreground">
                {t.alsoNote}
              </p>
            </div>
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
              {localize<readonly Group[]>(ALSO, lang).map((group) => (
                <div key={group.label}>
                  <dt className="text-[15px] font-semibold">{group.label}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
