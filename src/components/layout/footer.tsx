import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

const CODE = { es: "Código de este sitio", en: "This site's code" };

const LINKS = [
  { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "GitHub", href: siteConfig.socials.github },
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
] as const;

export function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-site flex-col gap-6 px-5 py-10 text-[15px] sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-muted-foreground">
            {siteConfig.role[lang]} {lang === "es" ? "en" : "in"}{" "}
            {siteConfig.location[lang]}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
          {[
            ...LINKS,
            // El repo es público: sirve de muestra de cómo programo.
            { label: CODE[lang], href: siteConfig.repo },
          ].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
