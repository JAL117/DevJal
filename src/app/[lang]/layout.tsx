import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { CommandPalette } from "@/components/command/command-palette";
import { getProjects } from "@/data/projects";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { LOCALES, localeHref } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/locale-params";
import { siteConfig } from "@/lib/site-config";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const SKIP = { es: "Saltar al contenido", en: "Skip to content" };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const lang = await readLocale(params);
  const title = `${siteConfig.name}, ${siteConfig.role[lang].toLowerCase()}`;
  const description = siteConfig.tagline[lang];
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s · ${siteConfig.name}` },
    description,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      url: localeHref("/", lang),
      siteName: siteConfig.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0a1a" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const lang = await readLocale(params);

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${archivo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider lang={lang}>
            <MotionProvider>
              <a
                href="#contenido"
                className="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-xl bg-brand px-4 py-3 font-medium text-brand-foreground transition-transform focus:translate-y-0"
              >
                {SKIP[lang]}
              </a>
              <Nav />
              <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
                {children}
              </main>
              <Footer lang={lang} />
              <CommandPalette
                projects={getProjects(lang).map(({ slug, title }) => ({
                  slug,
                  title,
                }))}
              />
            </MotionProvider>
          </LocaleProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
