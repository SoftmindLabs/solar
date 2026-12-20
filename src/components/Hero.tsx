import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";
import { HeroSlides } from "./HeroSlides";

/* Measured from the reference hero:
   section 1440×900, bg rgb(24,24,27), padding 0 60px
   stack   pt 120 → pt 20, justify-between, centred
   h1      Clash Grotesk 56 / 600 / 60.48 / -1.12
   sub     DM Sans 20 / 500 / 24 / -0.4
   cta     radius 9999, padding 20 32, gap 12 (the reference uses its own
           brand colour here; CGE's green #00a810 takes its place)
   fade    179px bottom gradient from rgba(24,24,27,0) to rgb(24,24,27)
   guide   padding 30 0, arrow left, label right                                */
export function Hero() {
  const { title, subtitle, cta, slides } = site.hero;
  return (
    <section id="top" className="relative h-[680px] overflow-clip bg-ink px-6 text-cream md:h-[900px] md:px-[60px]">
      <HeroSlides slides={slides} />
      <div className="absolute inset-0 bg-ink/35" />
      {/* the fade that carries the photo into the stats band */}
      <div className="absolute inset-x-0 bottom-0 h-[179px] bg-linear-to-b from-ink/0 to-ink" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col justify-between pt-28 md:pt-[120px]">
        <div className="flex flex-1 flex-col items-center justify-between pt-5">
          <div className="flex flex-col items-center gap-4 text-center">
            <Reveal>
              <h1 className="h-display text-[clamp(2.25rem,6vw,56px)]">{title}</h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-base font-medium -tracking-[0.02em] md:text-xl md:leading-6">{subtitle}</p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <a href={cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-cge px-8 py-5 text-lg font-semibold text-white transition hover:bg-cge-600 md:text-xl">
              {cta.label} <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="flex items-center justify-between py-[30px] text-cream/80">
          <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            className="animate-bounce" aria-hidden><path d="m6 7 6 6 6-6M6 13l6 6 6-6" /></svg>
          <span className="hidden text-lg md:inline">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
