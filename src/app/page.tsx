import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { Features } from "@/components/Features";
import { Financing } from "@/components/Financing";
import { Testimonials } from "@/components/Testimonials";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <SavingsCalculator />
        <Features />
        <Financing />
        <Testimonials />
        <QuoteCta />
      </main>
      <Footer />
    </>
  );
}
