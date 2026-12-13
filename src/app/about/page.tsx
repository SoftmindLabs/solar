import type { Metadata } from "next";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { AboutHero, Story, Values, Team, Projects } from "@/components/About";
import { Stats } from "@/components/Stats";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: `About us — ${site.brand}`,
  description: site.about.hero.subtitle,
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <AboutHero />
        <Story />
        <Stats />
        <Values />
        <Team />
        <Projects />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
