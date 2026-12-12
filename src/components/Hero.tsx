import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";
import { HeroSlides } from "./HeroSlides";

export function Hero() {
  const { title, subtitle, cta, slides } = site.hero;
  return (
    // Full screen everywhere. Phones: text + button stacked at the top so the lower half of the
    // photo stays clear. Desktop: button near the bottom.
    <section id="top" className="relative flex min-h-svh flex-col items-center overflow-hidden bg-night text-cream">
      <HeroSlides slides={slides} />
      <div className="absolute inset-0 bg-linear-to-b from-night/80 via-night/35 via-45% to-night/30 md:via-night/25 md:via-50% md:to-night/80" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-28 text-center md:pt-36">
        <Reveal>
          <h1 className="h-display text-[clamp(2.25rem,6vw,4.5rem)]">{title}</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-4 text-base font-medium sm:text-lg md:mt-5 md:text-xl">{subtitle}</p>
        </Reveal>
      </div>

      <Reveal delay={0.3} className="relative z-10 mt-auto mb-16 md:mb-27">
        <a href={cta.href} className="group inline-flex items-center gap-2 rounded-full bg-sun px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-sun/30 transition hover:bg-sun-600 md:px-8 md:py-4 md:text-xl">
          {cta.label} <Arrow />
        </a>
      </Reveal>

      <div className="absolute inset-x-0 bottom-3 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 text-cream/80 md:bottom-10">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-bounce" aria-hidden><path d="m6 7 6 6 6-6M6 13l6 6 6-6" /></svg>
        <span className="hidden text-lg md:inline">Scroll to explore</span>
      </div>
    </section>
  );
}
