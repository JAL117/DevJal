"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return <LocaleContext value={lang}>{children}</LocaleContext>;
}

/** Idioma de la página, para componentes de cliente. */
export function useLocale() {
  return useContext(LocaleContext);
}
