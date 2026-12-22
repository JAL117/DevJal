import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { actionClass } from "@/components/ui/action";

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
    <section className="mx-auto max-w-site px-5 pb-20 sm:px-6 sm:pb-28">
      <div className="rounded-3xl bg-band p-7 text-band-ink sm:p-12">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.06] font-semibold text-balance">
          {t.title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-pretty text-band-muted">
          {t.detail}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className={cn(
              actionClass(),
              "h-auto min-h-12 break-all focus-visible:ring-electric focus-visible:ring-offset-band",
            )}
          >
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              actionClass({ variant: "band" }),
              "focus-visible:ring-electric focus-visible:ring-offset-band",
            )}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
