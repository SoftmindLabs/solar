"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";

export function Financing() {
  const { title, subtitle, plans, cta, background } = site.financing;
  const [active, setActive] = useState<string>(plans[0].id);
  const plan = plans.find((p) => p.id === active)!;

  return (
    <section id="financing" className="relative overflow-hidden px-6 py-[90px] md:px-[60px]">
      <Image src={background} alt="" fill sizes="100vw" className="object-cover object-bottom" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f1f1f4] via-[#f1f1f4]/80 to-sky-400/40" />

      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="h-display text-5xl md:text-[56px]">{title}</h2>
          <p className="mt-5 max-w-sm text-xl leading-relaxed text-ink/60">{subtitle}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-[24px] bg-white p-10 shadow-xl shadow-black/5">
            <div role="tablist" className="flex flex-wrap gap-3">
              {plans.map((p) => (
                <button key={p.id} role="tab" aria-selected={p.id === active} onClick={() => setActive(p.id)}
                  className={`rounded-full px-6 py-3 text-lg font-medium transition ${p.id === active ? "bg-brand text-white" : "bg-brand-50 text-brand-600 hover:bg-brand-100"}`}>
                  {p.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={plan.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="mt-8 text-xl text-ink/60">Starts from</p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-[family-name:var(--font-display)] text-2xl font-semibold md:text-3xl">{site.currency}</span>
                  <span className="font-[family-name:var(--font-display)] text-5xl font-semibold tracking-tight md:text-6xl">{plan.from}</span>
                  <span className="text-2xl text-ink/60 md:text-3xl">{plan.unit}</span>
                </p>
                <p className="mt-6 flex items-center gap-2 rounded-lg bg-leaf-100/60 px-4 py-3 text-xl text-leaf">
                  {plan.badge}
                </p>
                <ul className="mt-6 space-y-2 text-lg">
                  {plan.points.map((pt) => (
                    <li key={pt} className="flex gap-3"><span className="text-brand">✓</span>{pt}</li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                  <a href={cta.href} className="group rounded-full bg-night px-8 py-4 text-xl font-semibold text-white transition hover:bg-brand">
                    {cta.label} <Arrow />
                  </a>
                  <span className="text-sm text-ink/50">{plan.note}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
