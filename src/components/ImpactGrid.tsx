import Image from "next/image";
import { home } from "@/content/home";
import { Reveal, RailProgress } from "./ui";
import { ArrowLink } from "./blocks";

/**
 * Home section 11 — the impact mosaic.
 * Reference: a #d4f0da band (90/0, gap 59) holding a three-column masonry of
 * rounded-[40px] tiles — photos, cream award tiles flanked by gold laurels, and
 * cream stat tiles led by an emoji — closed by a hairline and a "learn more" row.
 */
export function ImpactGrid() {
  const { title, awards, stats, photos, closing, cta } = home.impact;

  return (
    <section className="bg-brand-100 py-[60px] md:py-[90px]">
      <div className="mx-auto flex max-w-[1310px] flex-col gap-9 px-6 md:gap-[59px] md:px-0">
        <Reveal>
          <h2 className="h-display text-center text-[28px] leading-[36px] md:text-[56px] md:leading-[67px]">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>

        <div className="no-scrollbar -mx-6 grid snap-x snap-mandatory grid-flow-col grid-rows-[182px_182px] auto-cols-[260px] gap-4 overflow-x-auto scroll-px-6 px-6 md:mx-0 md:auto-cols-auto md:grid-flow-row md:grid-cols-3 md:grid-rows-none md:gap-[30px] md:overflow-visible md:px-0">
          {/* column 1 */}
          <div className="contents md:mt-20 md:flex md:w-auto md:flex-col md:gap-[26px]">
            <PhotoTile src={photos[0]} h="md:h-[420px]" overlay={stats[0]} delay={0} />
            <StatTile stat={stats[1]} delay={0.05} />
            <PhotoTile src={photos[1]} h="md:h-[500px]" delay={0.1} />
            <AwardTile text={awards[0].text} delay={0.15} />
          </div>

          {/* column 2 — sits highest; the outer columns drop to stagger it */}
          <div className="contents md:flex md:w-auto md:flex-col md:gap-[26px]">
            <AwardTile text={awards[1].text} delay={0.08} />
            <PhotoTile src={photos[2]} h="md:h-[480px]" delay={0.12} />
            <StatTile stat={stats[2]} delay={0.16} />
            <PhotoTile src={photos[3]} h="md:h-[420px]" delay={0.2} />
          </div>

          {/* column 3 */}
          <div className="contents md:mt-20 md:flex md:w-auto md:flex-col md:gap-[26px]">
            <PhotoTile src={photos[4]} h="md:h-[430px]" delay={0.1} />
            <AwardTile text={awards[2].text} delay={0.14} />
            <PhotoTile src={photos[5]} h="md:h-[500px]" delay={0.18} />
            <StatTile stat={stats[3]} delay={0.22} />
          </div>
        </div>
        <RailProgress className="-mt-8" />

        <Reveal delay={0.2} className="flex flex-col items-center gap-4 border-t border-ink/10 pt-8 text-center md:flex-row md:flex-wrap md:justify-between md:gap-6 md:text-left">
          <p className="max-w-3xl text-[16px] font-semibold md:text-[18px]">{closing}</p>
          <ArrowLink href={cta.href} tone="plain">{cta.label}</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

type Stat = { value: string; label: string; emoji: string };

function PhotoTile({ src, h, overlay, delay }: { src: string; h: string; overlay?: Stat; delay: number }) {
  return (
    <Reveal delay={delay} className={`relative row-span-2 h-full snap-start overflow-hidden rounded-[24px] md:row-span-1 md:rounded-[40px] ${h}`}>
      <Image src={src} alt="" fill sizes="(min-width:768px) 420px, 260px" className="object-cover" />
      {overlay && (
        <>
          <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/45 to-transparent" />
          <p className="absolute inset-x-0 top-0 p-5 text-[17px] leading-[25px] font-semibold text-white md:p-8 md:text-[20px] md:leading-[30px]">
            {overlay.value}
            <span className="block font-normal">{overlay.label}</span>
          </p>
        </>
      )}
    </Reveal>
  );
}

function StatTile({ stat, delay }: { stat: Stat; delay: number }) {
  return (
    <Reveal delay={delay} className="flex h-full snap-start flex-col items-center justify-center gap-2.5 rounded-[24px] bg-cream p-5 text-center md:h-auto md:min-h-[220px] md:gap-3 md:rounded-[40px] md:p-10">
      <span className="text-[32px] leading-none md:text-[40px]" aria-hidden>{stat.emoji}</span>
      <p className="text-[16px] leading-[24px] font-semibold md:text-[20px] md:leading-[30px]">
        {stat.value}
        <span className="block font-normal">{stat.label}</span>
      </p>
    </Reveal>
  );
}

function AwardTile({ text, delay }: { text: string; delay: number }) {
  return (
    <Reveal delay={delay} className="flex h-full snap-start items-center justify-center gap-2 rounded-[24px] bg-cream p-4 text-center md:h-auto md:min-h-[220px] md:gap-3 md:rounded-[40px] md:p-8">
      <Laurel />
      <p className="max-w-[200px] text-[15px] leading-[21px] font-medium md:text-[18px] md:leading-[26px]">{text}</p>
      <Laurel flip />
    </Reveal>
  );
}

/** The gold laurel branch the reference sets either side of an award. */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="32" height="52" viewBox="0 0 44 70" fill="none" aria-hidden
      className={`shrink-0 md:h-[70px] md:w-[44px] ${flip ? "-scale-x-100" : ""}`}>
      <path d="M34 4C18 12 8 26 9 42c1 13 9 21 18 24" stroke="#C9A227" strokeWidth="3" strokeLinecap="round" />
      {[
        [30, 9, -35], [24, 17, -28], [19, 26, -20], [15, 35, -10],
        [14, 45, 2], [17, 54, 14], [23, 61, 26],
      ].map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="8.5" ry="3.6" fill="#C9A227"
          transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </svg>
  );
}
