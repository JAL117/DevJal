import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { JourneyPath } from "@/components/home/journey-path";
import { AboutMe } from "@/components/home/about-me";
import { ExperienceSummary } from "@/components/home/experience-summary";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { StackStrip } from "@/components/home/stack-strip";
import { ContactCTA } from "@/components/home/contact-cta";
import { localeAlternates, localeHref } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { readLocale, type LocaleParams } from "@/lib/locale-params";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const lang = await readLocale(params);
  return { alternates: localeAlternates("/", lang) };
}

export default async function Home({ params }: LocaleParams) {
  const lang = await readLocale(params);
  // Le dice a Google quién es la persona de este sitio.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role[lang],
    description: siteConfig.tagline[lang],
    url: new URL(localeHref("/", lang), siteConfig.url).toString(),
    image: new URL("/jose-alberto/retrato.jpg", siteConfig.url).toString(),
    sameAs: [siteConfig.socials.linkedin, siteConfig.socials.github],
    worksFor: { "@type": "Organization", name: "1 to 1 AI" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad Politécnica de Chiapas",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Chiapas",
      addressCountry: "MX",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Hero lang={lang} />
      <JourneyPath />
      <AboutMe lang={lang} />
      <ExperienceSummary lang={lang} />
      <FeaturedProjects lang={lang} />
      <StackStrip lang={lang} />
      <ContactCTA lang={lang} />
    </>
  );
}
