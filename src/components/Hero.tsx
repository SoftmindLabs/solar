import Image from "next/image";
import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";

export function Hero() {
  const { title, subtitle, cta, image } = site.hero;
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-night text-cream">
      <Image src={image} alt="" fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/20 to-night/80" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-36 text-center">
        <Reveal>
          <h1 className="h-display text-[clamp(2.5rem,6vw,4.5rem)]">{title}</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-5 text-lg font-medium md:text-xl">{subtitle}</p>
        </Reveal>
      </div>

      <div className="relative z-10 flex w-full flex-col items-center gap-10 px-6 pb-10">
        <Reveal delay={0.3}>
          <a href={cta.href} className="group inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 text-xl font-semibold text-white shadow-lg shadow-sun/30 transition hover:bg-sun-600">
            {cta.label} <Arrow />
          </a>
        </Reveal>
        <div className="flex w-full max-w-7xl items-center justify-between text-cream/80">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-bounce" aria-hidden><path d="m6 7 6 6 6-6M6 13l6 6 6-6" /></svg>
          <span className="text-lg">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
