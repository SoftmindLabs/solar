"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { Reveal } from "./ui";

export function Features() {
  const { title, subtitle, items } = site.features;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 424, behavior: "smooth" });

  return (
    <section id="features" className="bg-gradient-to-b from-sand to-[#f3f3f4] py-24">
      <Reveal className="px-6 text-center">
        <h2 className="h-display text-4xl md:text-[56px]">{title}</h2>
        <p className="mt-5 text-xl text-ink/60">{subtitle}</p>
      </Reveal>

      <div ref={track} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 lg:scroll-px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        {items.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08} className="w-[85vw] max-w-[400px] shrink-0 snap-start">
            <article className="h-full overflow-hidden rounded-[24px] bg-white">
              <div className="relative h-[340px]">
                <Image src={f.image} alt="" fill sizes="400px" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
              </div>
              <div className="px-10 pb-10">
                <h3 className="text-[28px] font-medium leading-tight tracking-tight">{f.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink/60">{f.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto mt-10 flex w-fit gap-4 rounded-full bg-white p-1.5">
        {[-1, 1].map((d) => (
          <button key={d} onClick={() => scroll(d)} aria-label={d < 0 ? "Previous" : "Next"}
            className="grid h-12 w-12 place-items-center rounded-full bg-night text-white transition hover:bg-sun">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={d < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>
          </button>
        ))}
      </div>
    </section>
  );
}
