import { Hero } from "@/components/home/hero";
import { JourneyPath } from "@/components/home/journey-path";
import { AboutMe } from "@/components/home/about-me";
import { ExperienceSummary } from "@/components/home/experience-summary";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { StackStrip } from "@/components/home/stack-strip";
import { ContactCTA } from "@/components/home/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <JourneyPath />
      <AboutMe />
      <ExperienceSummary />
      <FeaturedProjects />
      <StackStrip />
      <ContactCTA />
    </>
  );
}
