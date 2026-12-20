import Image from "next/image";
import { storage } from "@/content/storage";
import { Reveal } from "./ui";
import { SectionHead, PointGrid } from "./blocks";

/** /storage section 00 — tall intro with three stacked blocks. */
export function StorageIntro() {
  const { title, blocks } = storage.intro;
  return (
    <>
      <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-night text-cream">
        <Image src={blocks[0].image} alt="" fill priority sizes="100vw" quality={80} className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-linear-to-b from-night/80 via-night/40 to-night" />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] pb-20 pt-36">
          <Reveal>
            <h1 className="h-display max-w-3xl text-[clamp(2.25rem,6vw,3.5rem)]">{title}</h1>
          </Reveal>
        </div>
        <div className="absolute inset-x-0 bottom-6 z-10 mx-auto hidden max-w-[1320px] text-cream/70 md:block">
          <span className="text-lg">Scroll to explore</span>
        </div>
      </section>

      <section className="bg-night pb-24 text-cream">
        <div className="mx-auto max-w-[1320px] space-y-16 px-6 md:space-y-24">
          {blocks.map((b, i) => (
            <div key={b.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={`relative aspect-4/3 overflow-hidden rounded-[30px] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={b.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="h-display text-[26px] leading-[34px] md:text-[36px]">{b.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-cream/70 md:text-xl">{b.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/** /storage section 01 — built for Ghanaian conditions. */
export function BatteryBuilt() {
  const { title, subtitle, points } = storage.built;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} subtitle={subtitle} align="left" />
        <div className="mt-12"><PointGrid items={points} columns={4} tone="card" /></div>
      </div>
    </section>
  );
}

/** /storage section 02 — the header above the simulator. */
export function SimulatorHeader() {
  return (
    <section className="bg-sand pt-24">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">
            {storage.simulatorHeader.title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
