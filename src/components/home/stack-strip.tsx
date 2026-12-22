import { TECH_LOGOS } from "@/components/icons/tech-logos";
import { localize, type Locale, type Localizable } from "@/lib/i18n";

type Group = { label: string; items: string };

const STACK: Localizable<readonly Group[]> = [
  {
    label: { es: "Interfaz", en: "Interface" },
    items: "Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Tiptap",
  },
  {
    label: { es: "Datos y servidor", en: "Data and server" },
    items: {
      es: "Supabase, PostgreSQL con RLS, Node.js, Vercel, Stripe",
      en: "Supabase, PostgreSQL with RLS, Node.js, Vercel, Stripe",
    },
  },
  {
    label: { es: "Móvil", en: "Mobile" },
    items: "Flutter, Firebase",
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
  {
    label: { es: "Ciencia de datos", en: "Data science" },
    items: {
      es: "Python, pandas, scikit-learn, algoritmos genéticos",
      en: "Python, pandas, scikit-learn, genetic algorithms",
    },
  },
];

export function StackStrip({ lang }: { lang: Locale }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-semibold text-balance">
            {lang === "es" ? "Con qué trabajo" : "What I work with"}
          </h2>
          <ul
            aria-label={lang === "es" ? "Mis tecnologías principales" : "My main technologies"}
            className="mt-8 flex flex-wrap gap-x-2.5 gap-y-4"
          >
            {TECH_LOGOS.map((logo) => (
              <li key={logo.name} className="group flex w-14 flex-col items-center gap-2">
                <span className="grid size-14 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors duration-200 group-hover:border-brand group-hover:text-foreground">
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
        <dl className="space-y-6">
          {localize<readonly Group[]>(STACK, lang).map((group) => (
            <div
              key={group.label}
              className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold">{group.label}</dt>
              <dd className="leading-relaxed text-muted-foreground">
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
