import type { Metadata } from "next";
import { esg } from "@/content/esg";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/blocks";
import { Pillars, MeasuredProgress, FounderNote, PeopleCommunities, GovernanceGrid, Reports } from "@/components/Esg";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = esg.meta;

/** All eight sections of the reference sustainability page, in the same order. */
export default function EsgPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero title={esg.hero.title} image={esg.hero.image} /> {/* 00 Header */}
        <Pillars />            {/* 01 Framework */}
        <MeasuredProgress />   {/* 02 Measured progress */}
        <FounderNote />        {/* 03 Founder's note */}
        <PeopleCommunities />  {/* 04 People & communities */}
        <GovernanceGrid />     {/* 05 Responsible growth */}
        <Reports />            {/* 06 Reports & updates */}
      </main>
      <Footer />               {/* 07 Footer */}
    </>
  );
}
