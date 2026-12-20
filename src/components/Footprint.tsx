import { home } from "@/content/home";
import { CountUp, Reveal } from "./ui";

/**
 * Home section 10 — "building more than rooftops".
 * Reference: padding 90/0/48, gradient #edf2fc → #e0e7ff, centred 56px Clash
 * headline, a full-bleed faint globe behind, and four 44px brand-blue
 * counters spread across 1247px at the foot of the section.
 */
export function Footprint() {
  const { title, stats } = home.footprint;
  return (
    <section className="relative overflow-clip bg-[linear-gradient(180deg,#edf2fc_0%,#e0e7ff_100%)] px-6 pt-[60px] md:pt-[90px] pb-12 md:px-0">
      <Reveal>
        <h2 className="h-display mx-auto max-w-[623px] text-center text-[28px] leading-[1.2] md:text-[56px] md:leading-[67px]">
          {title.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </h2>
      </Reveal>

      {/* Globe stage — 1366 wide, cropped to 505 tall, bleeding past the edges. */}
      <div className="relative mx-auto mt-6 h-[210px] w-full max-w-[1366px] overflow-hidden md:mt-8 md:h-[505px]">
        {/* eslint-disable-next-line @next/next/no-img-element -- a static decorative SVG; next/image would not optimise it */}
        <img
          src="/globe.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full select-none object-contain md:h-[635px] md:object-cover"
        />
      </div>

      <div className="relative mx-auto mt-8 grid max-w-[1247px] grid-cols-2 gap-y-6 px-6 md:mt-6 md:flex md:flex-wrap md:justify-between md:px-0">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}
            className={`flex flex-col items-center border-brand/15 md:min-w-[140px] md:flex-1 md:border-0 ${i % 2 === 0 ? "max-md:border-r" : ""} ${i < 2 ? "max-md:border-b max-md:pb-6" : ""}`}>
            <p className="font-[family-name:var(--font-display)] text-[24px] leading-none font-semibold tracking-[-0.88px] text-brand md:text-[44px] md:leading-[44px]">
              <CountUp value={s.value} suffix={"suffix" in s ? s.suffix : ""} />
            </p>
            <p className="mt-1.5 text-[15px] leading-[22px] text-ink/60 md:mt-1 md:text-[20px] md:leading-[30px]">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
