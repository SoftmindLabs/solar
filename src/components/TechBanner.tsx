import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "./ui";
import { ArrowLink } from "./blocks";

/* Section 09 of the reference: a rgb(29,25,60) card, radius 32, padding 56,
   inset inside a cream section — not a full-bleed dark band. */
export function TechBanner() {
  const { title, subtitle, chips, cta, image } = home.techBanner;
  return (
    <section className="bg-[linear-gradient(180deg,#fbfaf7_0%,#ecf1fc_100%)] px-6 py-10 md:px-[60px]">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-banner p-10 text-cream md:p-14">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-linear-to-r from-banner via-banner/90 to-banner/40" />
        <div className="relative">
          <Reveal>
            <h2 className="h-display max-w-xl text-[28px] leading-[36px] md:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-lg text-cream/70 md:text-xl">{subtitle}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            {chips.map((c) => (
              <span key={c} className="rounded-full border border-white/20 px-5 py-2.5 font-medium">{c}</span>
            ))}
          </Reveal>
          <Reveal delay={0.25} className="mt-12">
            <ArrowLink href={cta.href} tone="light">{cta.label}</ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
