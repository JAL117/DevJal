import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/fade-in";

const TEXT = {
  es: {
    title: "Cuéntame qué estás construyendo.",
    detail:
      "Si trabajas en tecnología o IA, o tienes una idea que quieres volver útil, escríbeme.",
  },
  en: {
    title: "Tell me what you're building.",
    detail:
      "If you work in tech or AI, or have an idea you want to make useful, write to me.",
  },
};

export function ContactCTA({ lang }: { lang: Locale }) {
  const t = TEXT[lang];

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
      <FadeIn y={32} className="rounded-3xl bg-band p-7 text-band-ink sm:p-12">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.06] font-semibold text-balance">
          {t.title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-pretty text-band-muted">
          {t.detail}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-12 items-center rounded-xl bg-electric px-5 font-medium break-all text-electric-ink transition-opacity hover:opacity-90 focus-visible:ring-electric focus-visible:ring-offset-band"
          >
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-xl border border-band-line px-5 font-medium transition-colors hover:bg-band-raised focus-visible:ring-electric focus-visible:ring-offset-band"
          >
            LinkedIn
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
