import Image from "next/image";
import { home } from "@/content/home";
import { Reveal } from "./ui";
import { ArrowLink } from "./blocks";

/**
 * Home section 11 — the impact mosaic.
 * Reference: a #e0e7ff band (90/0, gap 59) holding a three-column masonry of
 * rounded-[40px] tiles — photos, cream award tiles flanked by gold laurels, and
 * cream stat tiles led by an emoji — closed by a hairline and a "learn more" row.
 */
export function ImpactGrid() {
  const { title, awards, stats, photos, closing, cta } = home.impact;

  return (
    <section className="bg-brand-100 py-[90px]">
      <div className="mx-auto flex max-w-[1310px] flex-col gap-[59px] px-6 md:px-0">
        <Reveal>
          <h2 className="h-display text-center text-4xl md:text-[56px] md:leading-[67px]">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>

        <div className="grid gap-[30px] md:grid-cols-3">
          {/* column 1 */}
          <div className="flex flex-col gap-[26px] md:mt-20">
            <PhotoTile src={photos[0]} h="h-[420px]" overlay={stats[0]} delay={0} />
            <StatTile stat={stats[1]} delay={0.05} />
            <PhotoTile src={photos[1]} h="h-[500px]" delay={0.1} />
            <AwardTile text={awards[0].text} delay={0.15} />
          </div>

          {/* column 2 — sits highest; the outer columns drop to stagger it */}
          <div className="flex flex-col gap-[26px]">
            <AwardTile text={awards[1].text} delay={0.08} />
            <PhotoTile src={photos[2]} h="h-[480px]" delay={0.12} />
            <StatTile stat={stats[2]} delay={0.16} />
            <PhotoTile src={photos[3]} h="h-[420px]" delay={0.2} />
          </div>

          {/* column 3 */}
          <div className="flex flex-col gap-[26px] md:mt-20">
            <PhotoTile src={photos[4]} h="h-[430px]" delay={0.1} />
            <AwardTile text={awards[2].text} delay={0.14} />
            <PhotoTile src={photos[5]} h="h-[500px]" delay={0.18} />
            <StatTile stat={stats[3]} delay={0.22} />
          </div>
        </div>

        <Reveal delay={0.2} className="flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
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
    <Reveal delay={delay} className={`relative ${h} overflow-hidden rounded-[40px]`}>
      <Image src={src} alt="" fill sizes="(min-width:768px) 420px, 100vw" className="object-cover" />
      {overlay && (
        <>
          <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/45 to-transparent" />
          <p className="absolute inset-x-0 top-0 p-8 text-[20px] leading-[30px] font-semibold text-white">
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
    <Reveal delay={delay} className="flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-[40px] bg-cream p-10 text-center">
      <span className="text-[40px] leading-none" aria-hidden>{stat.emoji}</span>
      <p className="text-[20px] leading-[30px] font-semibold">
        {stat.value}
        <span className="block font-normal">{stat.label}</span>
      </p>
    </Reveal>
  );
}

function AwardTile({ text, delay }: { text: string; delay: number }) {
  return (
    <Reveal delay={delay} className="flex min-h-[220px] items-center justify-center gap-3 rounded-[40px] bg-cream p-8 text-center">
      <Laurel />
      <p className="max-w-[200px] text-[18px] leading-[26px] font-medium">{text}</p>
      <Laurel flip />
    </Reveal>
  );
}

/** The gold laurel branch the reference sets either side of an award. */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="44" height="70" viewBox="0 0 44 70" fill="none" aria-hidden
      className={`shrink-0 ${flip ? "-scale-x-100" : ""}`}>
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
