import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { ProductSpec } from "@/components/ProductSpec";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { FindUs } from "@/components/FindUs";
import { Features } from "@/components/Features";
import { Financing } from "@/components/Financing";
import { Service } from "@/components/Service";
import { Testimonials } from "@/components/Testimonials";
import { TechBanner } from "@/components/TechBanner";
import { Footprint } from "@/components/Footprint";
import { ImpactGrid } from "@/components/ImpactGrid";
import { Factory } from "@/components/Factory";
import { NewsTeaser } from "@/components/NewsTeaser";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

/** All sixteen sections of the reference homepage, in the same order. */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />              {/* 00 Hero */}
        <Stats />             {/* 01 Global stats */}
        <ProductSpec />       {/* 02 Flagship system */}
        <SavingsCalculator /> {/* 03 Savings calculator */}
        <FindUs />            {/* 04 Coverage map */}
        <Features />          {/* 05 Highlights */}
        <Financing />         {/* 06 Finance */}
        <Service />           {/* 07 Service & support */}
        <Testimonials />      {/* 08 Testimonials */}
        <TechBanner />        {/* 09 Technology banner */}
        <Footprint />         {/* 10 Footprint */}
        <ImpactGrid />        {/* 11 Impact grid */}
        <Factory />           {/* 12 Built locally */}
        <NewsTeaser />        {/* 13 News & blog */}
        <QuoteCta />          {/* 14 Bottom CTA */}
      </main>
      <Footer />              {/* 15 Footer */}
    </>
  );
}
