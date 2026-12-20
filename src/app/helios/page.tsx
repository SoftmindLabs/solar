import type { Metadata } from "next";
import { product } from "@/content/product";
import { Nav } from "@/components/Nav";
import { ProductHero } from "@/components/ProductHero";
import { ProductSpecs, ProductHighlights, Engineering, DesignSection, UtilitySection, Protection } from "@/components/Product";
import { Finishes } from "@/components/Finishes";
import { AppShowcase } from "@/components/Technology";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { Financing } from "@/components/Financing";
import { Service } from "@/components/Service";
import { Testimonials } from "@/components/Testimonials";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = product.meta;

/** All fifteen sections of the reference product page, in the same order. */
export default function HeliosPage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero />       {/* 00 Hero */}
        <ProductSpecs />      {/* 01 Spec row */}
        <ProductHighlights /> {/* 02 Highlights */}
        <Finishes />          {/* 03 Finish picker */}
        <Engineering />       {/* 04 Engineering + power modes */}
        <DesignSection />     {/* 05 Design */}
        <UtilitySection />    {/* 06 Everyday utility */}
        <AppShowcase />       {/* 07 App */}
        <SavingsCalculator /> {/* 08 Savings calculator */}
        <Protection />        {/* 09 Warranty & protection */}
        <Financing />         {/* 10 Finance */}
        <Service />           {/* 11 Service */}
        <Testimonials />      {/* 12 Testimonials */}
        <QuoteCta />          {/* 13 Bottom CTA */}
      </main>
      <Footer />              {/* 14 Footer */}
    </>
  );
}
