"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  LOCALE_COOKIE,
  localeHref,
  stripLocale,
  type Locale,
} from "@/lib/i18n";
import { useLocale } from "./locale-provider";

/** Lo que se lee en el botón va en el idioma al que lleva. */
export const OTHER_LANGUAGE = {
  es: { locale: "en", short: "EN", label: "View in English" },
  en: { locale: "es", short: "ES", label: "Ver en español" },
} as const;

/** Guarda el idioma elegido, para que la detección no lo cambie después. */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * Lleva a la misma página en el otro idioma. Es un enlace normal, sin precarga: si se
 * precargara antes de guardar la elección, el sitio regresaría al idioma detectado.
 */
export function LanguageLink({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { locale } = OTHER_LANGUAGE[useLocale()];
  const path = stripLocale(usePathname());

  return (
    <a
      href={localeHref(path, locale)}
      hrefLang={locale}
      lang={locale}
      onClick={() => rememberLocale(locale)}
      className={className}
    >
      {children}
    </a>
  );
}
