import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "./ui";

/* Section 09 of the reference: a rgb(29,25,60) card, radius 32, inset inside a cream
   section — not a full-bleed dark band. The illustration fills the card's right half
   from md up; on phones the reference moves it to a band across the card's top. */
export function TechBanner() {
  const { title, subtitle, partners, image } = home.techBanner;
  return (
    <section className="bg-[linear-gradient(180deg,#fbfaf7_0%,#edf8ef_100%)] px-6 py-10 md:px-[60px]">
      <div className="relative mx-auto flex max-w-[1320px] flex-col overflow-hidden rounded-[24px] bg-banner text-cream md:block md:min-h-[420px] md:rounded-[32px]">
        <div className="relative h-[325px] w-full shrink-0 md:absolute md:inset-y-0 md:left-[46%] md:right-0 md:h-auto md:w-auto">
          <Image src={image} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          {/* blends the image into the card: downward on phones, inward from the left on desktop */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(29,25,60,0)_0%,#1d193c_100%)] md:hidden" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#1d193c_0%,rgba(29,25,60,0)_38%)] md:block" />
        </div>

        <div className="relative p-6 pt-5 md:max-w-[54%] md:p-14">
          <Reveal>
            <h2 className="h-display text-[28px] leading-[36px] md:text-5xl">{title}</h2>
            <p className="mt-5 text-base leading-relaxed text-cream/70 md:text-[18px]">{subtitle}</p>
          </Reveal>
          {/* Logo tiles. Light plates so partner marks stay legible on the dark card;
              a partner with no logo file yet shows its name as a wordmark instead. */}
          <Reveal delay={0.15} className="mt-7 flex flex-wrap gap-3 md:mt-9">
            {partners.map((p) => (
              <span key={p.name}
                className="flex h-[60px] min-w-[132px] items-center justify-center rounded-[14px] bg-white px-5">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={120} height={36}
                    className="max-h-9 w-auto object-contain" />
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
