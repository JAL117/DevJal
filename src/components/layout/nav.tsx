"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { localeHref, stripLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { LanguageLink, OTHER_LANGUAGE } from "@/components/i18n/language-link";
import { PaletteTrigger } from "@/components/command/command-palette";
import { useLocale } from "@/components/i18n/locale-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { cn } from "@/lib/utils";

const SOCIALS = [
  { label: "GitHub", href: siteConfig.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedinIcon },
] as const;

const TEXT = {
  es: {
    main: "Principal",
    menu: "Menú",
    open: "Abrir menú",
    close: "Cerrar menú",
    home: "Inicio",
    email: "Correo",
  },
  en: {
    main: "Main",
    menu: "Menu",
    open: "Open menu",
    close: "Close menu",
    home: "Home",
    email: "Email",
  },
};

function isActive(pathname: string, href: string) {
  if (pathname === href) return true;
  return pathname.startsWith(`${href}/`);
}

export function Nav() {
  const lang = useLocale();
  const t = TEXT[lang];
  const other = OTHER_LANGUAGE[lang];
  // En español la página se arma en `/es/…` y se ve sin prefijo: se compara sin él.
  const pathname = stripLocale(usePathname());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5 sm:px-6">
        <Link
          href={localeHref("/", lang)}
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 font-semibold [font-stretch:108%]"
        >
          <span aria-hidden className="rounded-full size-4 bg-electric" />
          {siteConfig.shortName}
        </Link>

        <nav aria-label={t.main} className="hidden gap-1 md:flex">
          {siteConfig.nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={localeHref(item.href, lang)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-[15px] transition-colors",
                  active
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label[lang]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <PaletteTrigger className="mr-1 hidden lg:inline-flex" />
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group hidden size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
            >
              <Icon className="size-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-8" />
            </a>
          ))}
          <LanguageLink className="hidden size-10 items-center justify-center rounded-full border border-border bg-background/60 text-sm font-semibold text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-accent hover:text-foreground md:inline-flex">
            <span aria-hidden>{other.short}</span>
            <span className="sr-only">{other.label}</span>
          </LanguageLink>
          <ThemeToggle className="size-10" />
          <button
            type="button"
            aria-label={mobileOpen ? t.close : t.open}
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-border bg-background px-5 py-6 md:hidden"
      >
        <nav aria-label={t.menu} className="divide-y divide-border">
          {[
            { label: t.home, href: "/" },
            ...siteConfig.nav.map(({ label, href }) => ({
              label: label[lang],
              href,
            })),
          ].map((item) => (
            <Link
              key={item.href}
              href={localeHref(item.href, lang)}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className="block py-4 text-2xl font-semibold aria-[current=page]:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <LanguageLink className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-xl border border-border bg-card px-5 font-medium transition-colors hover:bg-accent">
          <Languages className="size-5 text-brand" aria-hidden />
          {other.label}
        </LanguageLink>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-muted-foreground">
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-foreground"
            >
              {label}
            </a>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="py-1 hover:text-foreground"
          >
            {t.email}
          </a>
        </div>
      </div>
    </header>
  );
}
