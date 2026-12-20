import type { Metadata } from "next";
import { storage } from "@/content/storage";
import { Nav } from "@/components/Nav";
import { StorageIntro, BatteryBuilt, SimulatorHeader } from "@/components/Storage";
import { BackupSimulator } from "@/components/BackupSimulator";
import { FindUs } from "@/components/FindUs";
import { QuoteCta } from "@/components/QuoteCta";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = storage.meta;

/** All six sections of the reference network page, in the same order. */
export default function StoragePage() {
  return (
    <>
      <Nav />
      <main>
        <StorageIntro />                      {/* 00 Intro */}
        <BatteryBuilt />                      {/* 01 Built for conditions */}
        <SimulatorHeader />                   {/* 02 Header */}
        <BackupSimulator />                   {/*    Backup simulator */}
        <FindUs heading={storage.findUs.title} /> {/* 03 Coverage */}
        <QuoteCta />                          {/* 04 Bottom CTA */}
      </main>
      <Footer />                              {/* 05 Footer */}
    </>
  );
}
