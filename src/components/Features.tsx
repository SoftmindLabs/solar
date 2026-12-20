"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { photo, img } from "@/content/img";
import { Reveal, RailProgress } from "./ui";

/**
 * Home section 05 — "Engineered for every rooftop".
 * Reference: sand section, padding 0/0/90, 140px gap; a full-bleed 596px photo,
 * then a centred header, then a 400x540 card rail (gap 24, 60px side inset)
 * and a white r50 pill holding two 50px night-coloured arrows.
 */
export function Features() {
  const { title, subtitle, items } = site.features;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 424, behavior: "smooth" });

  return (
    <section id="features" className="flex flex-col items-center gap-8 bg-[linear-gradient(180deg,#eef2f7_0%,#f1f2f1_9%,#f6f4ee_24%,#f6f4ee_100%)] pb-[60px] md:gap-[140px] md:pb-[90px]">
      {/* Full-bleed lead photo, as the reference's "Swap station box". The reference
          dissolves it into the section above with cloud plates; a top mask plus the
          section's own gradient gets the same join. */}
      <div className="relative h-[220px] w-full md:h-[596px]">
        <Image
          src={img(photo.rooftopWide, 2000)} alt="" fill priority={false} sizes="100vw"
          className="object-cover [-webkit-mask-image:linear-gradient(180deg,transparent_0,rgba(0,0,0,0.45)_120px,#000_260px)] [mask-image:linear-gradient(180deg,transparent_0,rgba(0,0,0,0.45)_120px,#000_260px)]"
        />
      </div>

      <div className="flex w-full flex-col items-center gap-10">
        <Reveal className="flex w-full flex-col items-start gap-4 px-6 text-left md:w-auto md:items-center md:text-center">
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px] md:leading-[67px]">{title}</h2>
          <p className="max-w-[531px] text-[17px] leading-[26px] tracking-[-0.4px] text-ink/60 md:text-[20px] md:leading-[30px]">{subtitle}</p>
        </Reveal>

        <div className="flex w-full flex-col items-center gap-10">
          <div ref={track} className="no-scrollbar flex w-full snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 md:scroll-px-[60px] md:px-[60px]">
            {items.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08} className="shrink-0 snap-start">
                <article className="flex h-[420px] w-[300px] flex-col overflow-clip rounded-[24px] bg-white pb-6 md:h-[540px] md:w-[400px] md:justify-between md:pb-10">
                  <div className="relative h-[200px] w-full shrink-0 md:h-[357px]">
                    <Image src={f.image} alt="" fill sizes="(min-width:768px) 400px, 300px" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-1.5 px-6 pt-5 md:gap-2 md:px-10 md:pt-6">
                    <h3 className="font-[family-name:var(--font-display)] text-[22px] leading-[28px] font-semibold tracking-[-0.6px] md:text-[30px] md:leading-[37.5px]">{f.title}</h3>
                    <p className="text-[16px] leading-[24px] tracking-[-0.4px] text-[#52525b] md:text-[20px] md:leading-[30px]">{f.text}</p>
                  </div>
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
      </div>
    </section>
  );
}
