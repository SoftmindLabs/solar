"use client";

import Image from "next/image";
import { useRef } from "react";
import { home } from "@/content/home";
import { photo, img } from "@/content/img";
import { Reveal, RailProgress } from "./ui";

const { title, promises, directions } = home.service;
const places = home.findUs.places;
const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const Wrench = () => (
  <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-orange text-white">
    <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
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

        <div className="no-scrollbar -mx-6 mt-15 flex snap-x snap-mandatory gap-8 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:px-0">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}
              className={`w-[260px] shrink-0 snap-start border-ink/10 md:w-auto md:px-10 ${i > 0 ? "md:border-l" : "md:pl-0"} ${i === promises.length - 1 ? "md:pr-0" : ""}`}>
              <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-[30px]">{p.title}</h3>
              <p className="mt-4 text-lg text-ink/55 md:text-xl">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <RailProgress />

        <div className="mt-15 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white px-5 py-2.5 text-base font-semibold">{home.findUs.country}</span>
          <span className="rounded-full bg-white px-5 py-2.5 text-base font-semibold">All regions</span>
        </div>
      </div>

      <div ref={track}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 md:scroll-px-[60px] md:px-[60px]">
        {places.map((p, i) => (
          <Reveal key={p.name} delay={Math.min(i * 0.04, 0.3)} className="snap-start">
            <article className="flex h-[387px] w-[300px] flex-col rounded-[16px] bg-white p-7 md:w-[360px] md:p-10 shadow-[0_1px_2px_0_rgba(15,14,37,0.05)]">
              <Wrench />
              <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight md:text-[30px]">{p.name}</h3>
              <p className="mt-3 text-lg text-ink/55">{p.area}</p>
              <a href={mapsUrl(`${p.name} ${p.area}`)} target="_blank" rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2.5 rounded-[999px] bg-sand px-4 py-2 text-base font-semibold text-ink transition hover:bg-cream">
                {directions}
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
