import type { MetadataRoute } from "next";
import { getProjects } from "@/data/projects";
import { DEFAULT_LOCALE, localeHref } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

/** Cada página una vez, con su versión en el otro idioma. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/projects",
    ...getProjects(DEFAULT_LOCALE).map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.map((path) => ({
    url: absolute(localeHref(path, "es")),
    alternates: {
      languages: {
        es: absolute(localeHref(path, "es")),
        en: absolute(localeHref(path, "en")),
      },
    },
  }));
}
