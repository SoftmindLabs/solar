"use client";

import Image from "next/image";
import { useState } from "react";
import { product } from "@/content/product";
import { Reveal } from "./ui";

/** /helios section 03 — the finish picker, standing in for the reference's 360° viewer. */
export function Finishes() {
  const { title, options } = product.finishes;
  const [active, setActive] = useState(0);

  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal><h2 className="h-display text-center text-[28px] leading-[36px] md:text-[56px]">{title}</h2></Reveal>

        <Reveal delay={0.1} className="relative mt-12 aspect-16/9 overflow-hidden rounded-[30px] bg-sand">
          {options.map((o, i) => (
            <Image key={o.label} src={o.image} alt={`${o.label} finish`} fill sizes="(min-width: 1024px) 80rem, 100vw"
              className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} />
          ))}
          <p className="absolute bottom-5 left-6 rounded-full bg-white/90 px-5 py-2.5 font-semibold">{options[active].label}</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {options.map((o, i) => (
            <button key={o.label} onClick={() => setActive(i)} aria-pressed={i === active}
              className={`flex items-center gap-3 rounded-full py-2.5 pl-2.5 pr-5 text-base font-semibold transition ${
                i === active ? "bg-night text-white" : "bg-white text-ink hover:bg-sand"
              }`}>
              <span className="h-7 w-7 rounded-full ring-1 ring-black/10" style={{ background: o.swatch }} />
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
