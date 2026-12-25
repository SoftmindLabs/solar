import type { Metadata } from "next";
import { packages } from "@/content/packages";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/blocks";
import { PackageTiers } from "@/components/Packages";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = packages.meta;

/** /packages — the six home system tiers, each anchored by id so other pages
 *  can deep-link straight to one (the homepage band points at #entry-tier). */
export default function PackagesPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          title={packages.hero.title}
          subtitle={packages.hero.subtitle}
          image={packages.hero.image}
          align="center"
          compact
        />
        <PackageTiers />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
