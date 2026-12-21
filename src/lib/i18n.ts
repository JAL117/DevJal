export const LOCALES = ["es", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** Vive en la raíz del sitio; los demás idiomas llevan prefijo (`/en`). */
export const DEFAULT_LOCALE: Locale = "es";

/** Guarda el idioma que la persona eligió con el botón. */
export const LOCALE_COOKIE = "locale";

/** Un texto en los dos idiomas. */
export type Text = Readonly<Record<Locale, string>>;

/** `T` como se escribe en `src/data`: cualquier texto libre puede ir en los dos idiomas. */
export type Localizable<T> = T extends string
  ? string extends T
    ? T | Text
    : T
  : T extends readonly (infer Item)[]
    ? readonly Localizable<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localizable<T[Key]> }
      : T;

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

function isText(value: object): value is Text {
  return LOCALES.every((locale) => locale in value);
}

function pick(value: unknown, lang: Locale): unknown {
  if (Array.isArray(value)) return value.map((item) => pick(item, lang));
  if (typeof value !== "object" || value === null) return value;
  if (isText(value)) return value[lang];
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, pick(item, lang)]),
  );
}

/** Deja los datos en un solo idioma. */
export function localize<T>(value: Localizable<T>, lang: Locale): T {
  return pick(value, lang) as T;
}

/** Enlace interno en el idioma indicado: `/about` en español, `/en/about` en inglés. */
export function localeHref(href: string, lang: Locale) {
  if (lang === DEFAULT_LOCALE) return href;
  const isHome = href === "/" || href.startsWith("/#");
  return `/${lang}${isHome ? href.slice(1) : href}`;
}

/** Ruta sin el prefijo de idioma. */
export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}

/** Las dos versiones de una página, para los buscadores. */
export function localeAlternates(path: string, lang: Locale) {
  return {
    canonical: localeHref(path, lang),
    languages: {
      es: localeHref(path, "es"),
      en: localeHref(path, "en"),
      "x-default": localeHref(path, DEFAULT_LOCALE),
    },
  };
}
