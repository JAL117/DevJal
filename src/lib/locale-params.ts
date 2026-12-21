import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";

export type LocaleParams = {
  params: Promise<{ lang: string }>;
};

/** Idioma de la ruta. Si no es uno de los nuestros, la página no existe. */
export async function readLocale(
  params: LocaleParams["params"],
): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
