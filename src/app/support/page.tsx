import type { Metadata } from "next";
import { support } from "@/content/support";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/blocks";
import { EnquiryForm, SupportDocuments, LocalTeams, Faq } from "@/components/Support";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = support.meta;

export default function SupportPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero compact title={support.hero.title} subtitle={support.hero.subtitle} />
        <EnquiryForm />
        <SupportDocuments />
        <LocalTeams />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
