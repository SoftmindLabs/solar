import { site } from "@/content/site";
import { CountUp, Reveal } from "./ui";
import { StatIcon } from "./Icons";

/* Measured from the reference stats band:
   section 1440×284, bg rgb(24,24,27), padding 20 44 60, inner max-width 1366, gaps 40 / 50
   eyebrow 18 / 600 / uppercase (reference uses periwinkle; CGE green tint here)
   value   30 / 600 / -0.6 / rgb(251,250,247)
   label   20 / 400 / -0.4 / rgba(251,250,247,.6)
   icons   ~72px                                                                   */
export function Stats() {
  const { eyebrow, items } = site.stats;
  return (
    <section className="relative overflow-clip bg-ink px-6 pb-15 pt-5 text-cream md:px-11">
      {/* glow rising from the foot of the band, in CGE green */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-[radial-gradient(46%_100%_at_50%_100%,rgba(0,168,16,0.5)_0%,rgba(0,134,13,0.26)_42%,rgba(0,168,16,0.07)_70%,transparent_88%)]" />

      {/* topographic contour wash */}
      <svg aria-hidden viewBox="0 0 1440 240" preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[200px] w-full">
        <defs>
          <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5ce06d" stopOpacity="0" />
            <stop offset=".5" stopColor="#5ce06d" stopOpacity=".5" />
            <stop offset="1" stopColor="#5ce06d" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }, (_, n) => n * 13).map((o) => (
          <path key={o} d={`M0 ${120 + o} C 300 ${56 + o * 0.92} 560 ${184 + o * 1.05} 860 ${112 + o * 0.96} S 1240 ${64 + o * 0.9} 1440 ${128 + o}`}
            fill="none" stroke="url(#wave)" strokeWidth="1" />
        ))}
      </svg>

      <div className="relative mx-auto flex max-w-[1366px] flex-col items-center gap-8 md:gap-[50px]">
        <p className="max-w-[280px] text-center text-[13px] font-semibold uppercase tracking-[0.06em] text-cge-300 md:max-w-none md:text-lg md:tracking-normal">{eyebrow}</p>

        <div className="grid w-full grid-cols-1 lg:grid-cols-4 lg:gap-y-10">
          {items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}
              className="border-white/10 max-lg:border-b max-lg:py-4 lg:flex lg:justify-center lg:[&:not(:first-child)]:border-l">
              {/* phones: value and label left, icon right. lg: icon above, left aligned. */}
              <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start lg:px-4">
                <div className="order-1 lg:order-2">
                  <div className="font-[family-name:var(--font-display)] text-[26px] font-semibold -tracking-[0.02em] md:text-[30px]">
                    <CountUp value={s.value} decimals={"decimals" in s ? s.decimals : 0} suffix={s.suffix} />
                  </div>
                  <div className="text-[15px] -tracking-[0.02em] text-cream/60 md:text-xl">{s.label}</div>
                </div>
                <div className="order-2 shrink-0 lg:order-1 lg:mb-3"><StatIcon name={s.icon} /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
