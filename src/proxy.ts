import { NextResponse, userAgent, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  localeHref,
  stripLocale,
  type Locale,
} from "@/lib/i18n";

/** Países donde el español es el idioma principal (ISO 3166-1). */
const SPANISH_SPEAKING = new Set(
  "AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE".split(" "),
);

const ONE_YEAR = 60 * 60 * 24 * 365;

function detectLocale(request: NextRequest): Locale {
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(chosen)) return chosen;

  // Los buscadores y las vistas previas suelen leer desde Estados Unidos: ven lo que pidieron.
  const languages = request.headers.get("accept-language");
  if (!languages || userAgent(request).isBot) return DEFAULT_LOCALE;

  // Lo agrega Vercel; en local no existe y solo cuenta el idioma del navegador.
  const country = request.headers.get("x-vercel-ip-country");
  if (country && SPANISH_SPEAKING.has(country)) return "es";
  return /^\s*es\b/i.test(languages) ? "es" : "en";
}

/** El español no lleva prefijo; a quien no lo habla se le lleva a `/en`. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefix = pathname.split("/")[1];
  const url = request.nextUrl.clone();

  if (prefix === DEFAULT_LOCALE) {
    url.pathname = stripLocale(pathname);
    const response = NextResponse.redirect(url);
    response.cookies.set(LOCALE_COOKIE, DEFAULT_LOCALE, {
      maxAge: ONE_YEAR,
      sameSite: "lax",
    });
    return response;
  }
  if (isLocale(prefix)) return NextResponse.next();

  const locale = detectLocale(request);
  if (locale !== DEFAULT_LOCALE) {
    url.pathname = localeHref(pathname, locale);
    return NextResponse.redirect(url);
  }
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Solo páginas: ni archivos, ni lo interno de Next.js y Vercel, ni la imagen para compartir.
  matcher: ["/((?!_next/|_vercel/|.*\\.|.*opengraph-image).*)"],
};
