import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "./ui";

/* Section 09 of the reference: a rgb(29,25,60) card, radius 32, inset inside a cream
   section — not a full-bleed dark band. The reference fills the card's right half with
   an illustration; here the card carries the partner logos instead. */
export function TechBanner() {
  const { title, subtitle, partners } = home.techBanner;
  return (
    <section className="bg-[linear-gradient(180deg,#fbfaf7_0%,#edf8ef_100%)] px-6 py-10 md:px-[60px]">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[24px] bg-banner text-cream md:rounded-[32px]">
        <div className="p-6 pt-7 md:p-14">
          <Reveal>
            <h2 className="h-display text-[28px] leading-[36px] md:text-5xl">{title}</h2>
            <p className="mt-5 max-w-[560px] text-base leading-relaxed text-cream/70 md:text-[18px]">{subtitle}</p>
          </Reveal>
          {/* Logo tiles. Light plates so partner marks stay legible on the dark card.
              Each mark sits in a fixed box with object-contain, so logos of different
              aspect ratios read at the same optical size; a partner with no logo file
              yet shows its name as a wordmark instead. */}
          {/* A grid rather than fixed-width tiles, so the row always spans the card
              instead of stopping short of its right edge. Two up until lg, where
              four columns still leave each logo room to read. */}
          <Reveal delay={0.15} className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:gap-4 lg:grid-cols-4">
            {partners.map((p) => (
              <span key={p.name}
                className="flex h-[72px] items-center justify-center rounded-[14px] bg-white px-4 md:h-[100px] md:px-6">
                {p.logo ? (
                  <span className="relative h-9 w-full md:h-12">
                    <Image src={p.logo} alt={p.name} fill sizes="(min-width:1024px) 240px, 50vw" className="object-contain" />
                  </span>
                ) : (
                  <span className="text-center text-[13px] font-semibold leading-tight text-ink">{p.name}</span>
                )}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
