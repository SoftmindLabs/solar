"use client";

import Image from "next/image";
import { useRef } from "react";
import { home } from "@/content/home";
import { photo, img } from "@/content/img";
import { Reveal, RailProgress } from "./ui";

const { title, promises, directions } = home.service;
const places = home.findUs.places;
const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Pin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinejoin="round" aria-hidden className="shrink-0">
    <path d="m12 2 10 10-10 10L2 12 12 2z" /><path d="m9.5 14 5-4-2.5 5.5" />
  </svg>
);

const Wrench = () => (
  <span className="grid h-[64px] w-[64px] place-items-center rounded-full bg-orange text-white md:h-[72px] md:w-[72px]">
    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="md:h-[34px] md:w-[34px]">
      <path d="M21.7 18.6 13.4 10.3a5.5 5.5 0 0 0-7-7l3.6 3.6-2.1 2.1L4.3 5.4a5.5 5.5 0 0 0 7 7l8.3 8.3a1.5 1.5 0 0 0 2.1-2.1z" />
    </svg>
  </span>
);

/* Section 07 of the reference: rgb(242,241,246) band; three plain promise columns split by
   hairlines (no cards); then a horizontally scrolling row of 360×387 white cards,
   radius 16, padding 40, shadow rgba(15,14,37,.05) 0 1px 2px, each with an orange disc
   and a rgb(246,244,238) pill button. */
export function Service() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 384, behavior: "smooth" });

  return (
    <section id="service" className="relative z-0 scroll-mt-24 bg-lilac pb-[60px] md:pb-[90px]">
      {/* One continuous photo. It starts above this section, behind the fading tail of
          the Finance band, so the two sections read as a single image instead of two
          photos butted together. Measured off the reference: 675px tall on phones
          (305 of it above), 1350px from md up (700 above). */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[305px] h-[675px] overflow-hidden md:-top-[700px] md:h-[1350px]">
        <Image src={img(photo.installerCrew, 2000)} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(180deg,rgba(242,241,246,0)_0%,rgba(242,241,246,0.9)_62%,#f2f1f6_88%)]" />
      </div>
      {/* Reserves the part of the photo that falls inside this section. */}
      <div className="h-[370px] md:h-[650px]" />

      <div className="relative mx-auto -mt-16 max-w-[1320px] px-6 md:px-[60px]">
        <Reveal>
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>

        <div className="no-scrollbar -mx-6 mt-15 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:px-0">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}
              className={`w-[min(100vw_-_96px,360px)] shrink-0 snap-start border-ink/10 md:w-auto md:border-r-0 md:px-10 md:pr-10 ${i > 0 ? "md:border-l" : "md:pl-0"} ${i === promises.length - 1 ? "md:pr-0" : "max-md:border-r max-md:pr-5"}`}>
              <h3 className="text-[19px] font-semibold leading-[24px] tracking-tight md:text-[30px] md:leading-tight">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/55 md:mt-4 md:text-xl">{p.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="no-scrollbar -mx-6 mt-9 flex items-center gap-3.5 overflow-x-auto px-6 md:mx-0 md:mt-15 md:flex-wrap md:px-0">
          {[home.findUs.country, "All regions"].map((t) => (
            <span key={t} className="flex h-[46px] min-w-[168px] shrink-0 items-center justify-between gap-2 rounded-full bg-white px-5 text-[15px] font-semibold md:min-w-0 md:justify-start md:text-base">
              {t} <Chevron />
            </span>
          ))}
        </div>
      </div>

      <div ref={track}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto md:gap-6 scroll-pl-6 scroll-pr-6 pl-6 pr-6 md:scroll-pl-[max(60px,calc((100%_-_1320px)/2_+_60px))] md:scroll-pr-[60px] md:pl-[max(60px,calc((100%_-_1320px)/2_+_60px))] md:pr-[60px]">
        {places.map((p, i) => (
          <Reveal key={p.name} delay={Math.min(i * 0.04, 0.3)} className="snap-start">
            <article className="flex h-[300px] w-[300px] flex-col rounded-[16px] bg-white p-6 md:h-[387px] md:w-[360px] md:p-10 shadow-[0_1px_2px_0_rgba(15,14,37,0.05)]">
              <Wrench />
              <h3 className="mt-6 text-[22px] font-semibold leading-[27px] tracking-tight md:mt-8 md:text-[30px] md:leading-tight">{p.name}</h3>
              <p className="mt-2 text-[15px] text-ink/55 md:mt-3 md:text-lg">{p.area}</p>
              <a href={mapsUrl(`${p.name} ${p.area}`)} target="_blank" rel="noreferrer"
                className="mt-auto flex h-[52px] items-center justify-center gap-2.5 rounded-[999px] bg-sand px-4 text-[15px] font-semibold text-ink transition hover:bg-cream md:h-auto md:w-fit md:px-4 md:py-2 md:text-base">
                <span className="order-2 md:order-1"><Pin /></span>
                <span className="order-1 md:order-2">{directions}</span>
              </a>
            </article>
          </Reveal>
        ))}
      </div>
      <RailProgress />

      <div className="mx-auto mt-10 hidden w-fit items-center gap-4 rounded-[50px] bg-white p-2 md:flex">
        {[-1, 1].map((d) => (
          <button key={d} onClick={() => scroll(d)} aria-label={d < 0 ? "Previous" : "Next"}
            className="grid h-[50px] w-[50px] place-items-center rounded-[25px] bg-night text-white transition hover:bg-brand">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={d < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>
          </button>
        ))}
      </div>
    </section>
  );
}
