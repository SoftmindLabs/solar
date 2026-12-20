import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "./ui";
import { ArrowLink } from "./blocks";

/**
 * Home section 02 — the flagship system.
 * Reference: cream section (90/60, gap 40) with 60px rounded corner cut-outs,
 * a centred 56px heading, then a 1320x537 r24 card — photo bleeding right under
 * a wash, wordmark + tagline top-left, a 2x2 spec grid (30px values, 20px
 * labels), a night pill CTA, and a right-aligned disclaimer under the card.
 */
export function ProductSpec() {
  const { title, subtitle, specs, cta, disclaimer, wordmark, image } = home.product;
  return (
    <section id="system" className="relative z-10 flex scroll-mt-24 flex-col items-center gap-10 rounded-t-[60px] bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      {/* The reference fills the two top corners with ink wedges, so the cream
          panel reads as curving up over the dark stats band above it. */}
      <CornerWedge side="left" />
      <CornerWedge side="right" />

      <Reveal className="w-full max-w-[1246px] text-center">
        <h2 className="h-display mx-auto max-w-[300px] text-balance text-[27px] leading-[34px] md:max-w-none md:text-[56px] md:leading-[67px]">{title}</h2>
      </Reveal>

      <Reveal delay={0.1} className="flex w-full max-w-[1320px] flex-col items-center gap-6 md:items-end">
        <div className="relative w-full overflow-clip rounded-[24px] bg-white p-5 md:h-[537px] md:bg-[#eceae4] md:p-0">
          {/* A photo band above the copy on phones; full-bleed behind it from md up. */}
          <div className="relative h-[220px] w-full overflow-hidden rounded-[16px] md:absolute md:inset-0 md:h-full md:rounded-none">
            <Image src={image} alt="" fill sizes="(min-width:768px) 1320px, 100vw" className="object-cover" />
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(236,234,228,0.97)_0%,rgba(236,234,228,0.9)_32%,rgba(236,234,228,0.45)_55%,rgba(236,234,228,0)_72%)] md:block" />
          </div>

          <div className="relative flex flex-col justify-center gap-6 pt-6 md:h-full md:max-w-[600px] md:gap-10 md:p-[60px] md:pt-[60px]">
            <div className="flex flex-col gap-5">
              <p className="font-[family-name:var(--font-display)] text-[36px] leading-[0.95] font-semibold tracking-tight italic md:text-[56px]">
                {wordmark}
              </p>
              <p className="text-[17px] leading-[26px] text-[#52525b] md:text-[20px] md:leading-[30px]">{subtitle}</p>
            </div>

            <hr className="border-ink/10 md:hidden" />

            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:gap-x-15 md:gap-y-[30px]">
              {specs.map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <dt className="font-[family-name:var(--font-display)] text-[21px] leading-7 font-semibold tracking-[-0.6px] md:text-[30px] md:leading-9">
                    {s.value} <span className="text-[21px] md:text-[24px]">{s.unit}</span>
                  </dt>
                  <dd className="text-[16px] leading-[24px] text-ink/60 md:text-[20px] md:leading-[30px]">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div className="w-full"><ArrowLink href={cta.href} full>{cta.label}</ArrowLink></div>
          </div>
        </div>

        <p className="w-full text-center text-base text-ink/40 md:text-right">{disclaimer}</p>
      </Reveal>
    </section>
  );
}

/** One 60x60 corner cut-out, traced from the reference's "Subtract" shapes. */
function CornerWedge({ side }: { side: "left" | "right" }) {
  return (
    <svg
      width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden
      className={`pointer-events-none absolute top-0 ${side === "left" ? "left-0" : "right-0"}`}
    >
      <path
        d={side === "left"
          ? "M0 0H60C26.8629 0 0 26.8629 0 60V0Z"
          : "M60 0H0C33.1371 0 60 26.8629 60 60V0Z"}
        fill="#18181B"
      />
    </svg>
  );
}
