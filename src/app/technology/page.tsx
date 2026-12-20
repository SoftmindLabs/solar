import type { Metadata } from "next";
import { technology } from "@/content/technology";
import { Nav } from "@/components/Nav";
import { TechIntro, AppShowcase, TechFeatures } from "@/components/Technology";
import { AlwaysOn } from "@/components/AlwaysOn";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = technology.meta;

/** All seven sections of the reference technology page, in the same order. */
export default function TechnologyPage() {
  return (
    <>
      <Nav />
      <main>
        <TechIntro />           {/* 00 Intro */}
        <AppShowcase dark={false} />
        <TechFeatures />        {/* 01–03 Connect, PayTrack, SunMap */}
        <AlwaysOn />            {/* 04 Always on */}
        <QuoteCta />            {/* 05 Bottom CTA */}
      </main>
      <Footer />                {/* 06 Footer */}
    </>
  );
}
