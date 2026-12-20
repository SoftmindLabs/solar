import type { Metadata } from "next";
import { leadership } from "@/content/leadership";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/blocks";
import { LeadershipGroups } from "@/components/Leadership";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = leadership.meta;

export default function LeadershipPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero compact title={leadership.hero.title} subtitle={leadership.hero.subtitle} image={leadership.hero.image} />
        <LeadershipGroups />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
