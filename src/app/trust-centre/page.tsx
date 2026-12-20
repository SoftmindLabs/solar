import type { Metadata } from "next";
import { trust } from "@/content/trust";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/blocks";
import { TrustPolicies } from "@/components/Trust";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = trust.meta;

export default function TrustCentrePage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero compact eyebrow={trust.hero.eyebrow} title={trust.hero.title} subtitle={trust.hero.subtitle} />
        <TrustPolicies />
      </main>
      <Footer />
    </>
  );
}
