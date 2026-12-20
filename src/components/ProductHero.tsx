"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { product } from "@/content/product";
import { Reveal, Arrow } from "./ui";

/** /helios section 00 — hero with the rotating value line from the reference. */
export function ProductHero() {
  const { rotating, suffix, cta, image } = product.hero;
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || rotating.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % rotating.length), 3200);
    return () => clearInterval(t);
  }, [reduce, rotating.length]);

  return (
    <section className="relative flex min-h-svh flex-col items-center overflow-hidden bg-night text-cream">
      <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-night/80 via-night/45 to-night/85" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col justify-center px-6 pt-24 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100/80">{product.name}</p>
          <h1 className="h-display mt-5 text-[clamp(2rem,5.5vw,3.5rem)]">
            <span className="block min-h-[1.2em]">
              <AnimatePresence mode="wait">
                <motion.span key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45 }} className="inline-block">
                  {rotating[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block text-cream/80">{suffix}</span>
          </h1>
        </Reveal>
      </div>

      <Reveal delay={0.25} className="relative z-10 mt-auto mb-16 md:mb-24">
        <a href={cta.href} className="group inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-600 md:text-xl">
          {cta.label} <Arrow />
        </a>
      </Reveal>

      <div className="absolute inset-x-0 bottom-3 z-10 mx-auto flex max-w-[1320px] items-center justify-between px-6 text-cream/80 md:bottom-10">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-bounce" aria-hidden><path d="m6 7 6 6 6-6M6 13l6 6 6-6" /></svg>
        <span className="hidden text-lg md:inline">Scroll to explore</span>
      </div>
    </section>
  );
}
