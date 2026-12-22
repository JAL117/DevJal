"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/locale-provider";
import { localeHref } from "@/lib/i18n";

const TEXT = {
  es: {
    title: "Esta página no existe.",
    detail:
      "Puede que el enlace esté mal escrito o que la página haya cambiado de lugar.",
    home: "Ir al inicio",
    projects: "Ver proyectos",
  },
  en: {
    title: "This page doesn't exist.",
    detail: "The link may be misspelled, or the page may have moved.",
    home: "Go to the home page",
    projects: "See projects",
  },
};

export default function NotFound() {
  const lang = useLocale();
  const t = TEXT[lang];

  return (
    <div className="mx-auto max-w-site px-5 py-24 sm:px-6 sm:py-32">
      <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold text-balance">
        {t.title}
      </h1>
      <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
        {t.detail}
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href={localeHref("/", lang)}
          className="inline-flex h-12 items-center rounded-xl bg-brand px-5 font-medium text-brand-foreground transition-opacity hover:opacity-90"
        >
          {t.home}
        </Link>
        <Link
          href={localeHref("/projects", lang)}
          className="inline-flex h-12 items-center rounded-xl border border-border bg-card px-5 font-medium transition-colors hover:bg-accent"
        >
          {t.projects}
        </Link>
      </div>
    </div>
  );
}
