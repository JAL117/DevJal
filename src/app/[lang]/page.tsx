import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { JourneyPath } from "@/components/home/journey-path";
import { AboutMe } from "@/components/home/about-me";
import { ExperienceSummary } from "@/components/home/experience-summary";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { StackStrip } from "@/components/home/stack-strip";
import { ContactCTA } from "@/components/home/contact-cta";
import { localeAlternates } from "@/lib/i18n";
import { readLocale, type LocaleParams } from "@/lib/locale-params";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const lang = await readLocale(params);
  return { alternates: localeAlternates("/", lang) };
}

export default async function Home({ params }: LocaleParams) {
  const lang = await readLocale(params);

  return (
    <>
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
