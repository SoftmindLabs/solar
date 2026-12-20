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
    <section className="relative overflow-clip bg-[linear-gradient(180deg,#edf2fc_0%,#e0e7ff_100%)] px-6 pt-[90px] pb-12 md:px-0">
      <Reveal>
        <h2 className="h-display mx-auto max-w-[623px] text-center text-4xl leading-[1.2] md:text-[56px] md:leading-[67px]">
          {title.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
        </h2>
      </Reveal>

      {/* Globe stage — 1366 wide, cropped to 505 tall, bleeding past the edges. */}
      <div className="relative mx-auto mt-8 h-[320px] w-full max-w-[1366px] md:h-[505px]">
        {/* eslint-disable-next-line @next/next/no-img-element -- a static decorative SVG; next/image would not optimise it */}
        <img
          src="/globe.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[635px] w-full select-none object-cover"
        />
      </div>

      <div className="relative mx-auto mt-6 flex max-w-[1247px] flex-wrap justify-between gap-y-8 px-6 md:px-0">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="flex min-w-[140px] flex-1 flex-col items-center">
            <p className="font-[family-name:var(--font-display)] text-[32px] leading-none font-semibold tracking-[-0.88px] text-brand md:text-[44px] md:leading-[44px]">
              <CountUp value={s.value} suffix={"suffix" in s ? s.suffix : ""} />
            </p>
            <p className="mt-1 text-[20px] leading-[30px] text-ink/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
