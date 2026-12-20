"use client";

import Image from "next/image";
import { useRef } from "react";
import { home } from "@/content/home";
import { Reveal, RailProgress } from "./ui";

/**
 * Home section 12 — "Built for Ghanaian roofs".
 * Reference: padding 90/0, gap 90, gradient #e0e7ff → #fbfaf7; a header row of
 * kente bands flanking a centred 56px heading, a 922px centred 44px statement
 * at 40% ink, then a rail of 400x480 indigo r16 cards with the photo above an
 * 80px copy foot, and the white arrow pill.
 */
export function Factory() {
  const { title, statement, points } = home.factory;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 424, behavior: "smooth" });

  return (
    <section className="flex flex-col items-center gap-14 bg-[linear-gradient(180deg,#e0e7ff_0%,#fbfaf7_100%)] py-[60px] md:py-[90px] md:gap-[90px]">
      <Reveal className="flex w-full max-w-[1310px] items-center justify-between px-6 md:px-0">
        <Kente className="hidden lg:block" />
        <h2 className="h-display max-w-[612px] text-center text-[28px] leading-[36px] md:text-[56px] md:leading-[60.48px]">
          {title.map((l) => <span key={l} className="block">{l}</span>)}
        </h2>
        <Kente className="hidden scale-x-[-1] lg:block" />
      </Reveal>

      <Reveal delay={0.1}>
        <p className="h-display mx-auto max-w-[922px] px-6 text-center text-2xl leading-snug text-ink/40 md:px-0 md:text-[44px] md:leading-[61px]">
          {statement}
        </p>
      </Reveal>

      <div className="flex w-full flex-col items-center gap-0 md:gap-10">
        <div ref={track} className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 md:gap-6 px-6 md:scroll-px-[60px] md:px-[60px]">
          {points.map((p, i) => (
            <Reveal key={p.text} delay={i * 0.08} className="shrink-0 snap-start">
              <article className="relative h-[358px] w-[300px] overflow-hidden rounded-[16px] bg-brand-800 text-cream md:h-[480px] md:w-[400px]">
                <div className="relative h-[298px] w-full md:h-[400px]">
                  <Image src={p.image} alt="" fill sizes="400px" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-brand-800" />
                </div>
                <h3 className="absolute inset-x-0 bottom-0 px-6 pb-6 text-[19px] leading-[25px] font-semibold md:px-10 md:pb-10 md:text-[24px] md:leading-[31.2px]">{p.text}</h3>
              </article>
            </Reveal>
          ))}
        </div>
        <RailProgress />

        <div className="hidden w-fit items-center gap-4 rounded-[50px] bg-white p-2 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => scroll(d)} aria-label={d < 0 ? "Previous" : "Next"}
              className="grid h-[50px] w-[50px] place-items-center rounded-[25px] bg-night text-white transition hover:bg-brand">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={d < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The kente band the reference sets either side of the heading. */
function Kente({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a static decorative SVG; next/image would not optimise it
  return <img src="/kente.svg" alt="" aria-hidden className={`h-24 w-[306px] shrink-0 select-none ${className}`} />;
}
