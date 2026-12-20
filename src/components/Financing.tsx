"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";

export function Financing() {
  const { title, subtitle, plans, cta } = site.financing;
  const [active, setActive] = useState<string>(plans[0].id);
  const plan = plans.find((p) => p.id === active)!;

  return (
    <section id="financing" className="relative overflow-hidden bg-white px-6 py-[60px] md:py-[90px] md:px-[60px]">
      {/* The reference blends down from the section above with a 29px bar and a 258px fade */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[29px] bg-[#f2f1f5]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[29px] h-[258px] bg-[linear-gradient(180deg,#f2f1f5_0%,rgba(241,240,245,0)_100%)]" />

      <div className="relative mx-auto grid max-w-[1320px] gap-8 md:gap-12 md:px-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">{title}</h2>
          <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-ink/60 md:mt-5 md:text-xl">{subtitle}</p>
        </Reveal>

        <Reveal delay={0.15} className="min-w-0">
          <div className="rounded-[24px] bg-white p-6 shadow-xl shadow-black/5 md:p-10">
            <div role="tablist" className="no-scrollbar -mx-6 flex gap-3 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
              {plans.map((p) => (
                <button key={p.id} role="tab" aria-selected={p.id === active} onClick={() => setActive(p.id)}
                  className={`shrink-0 rounded-full px-6 py-3 text-lg font-medium transition ${p.id === active ? "bg-brand text-white" : "bg-brand-50 text-brand-600 hover:bg-brand-100"}`}>
                  {p.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={plan.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="mt-7 text-[17px] text-ink/60 md:mt-8 md:text-xl">Starts from</p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-[family-name:var(--font-display)] text-xl font-semibold md:text-3xl">{site.currency}</span>
                  <span className="font-[family-name:var(--font-display)] text-[40px] font-semibold tracking-tight md:text-6xl">{plan.from}</span>
                  <span className="text-xl text-ink/60 md:text-3xl">{plan.unit}</span>
                </p>
                <p className="mt-6 flex items-center gap-2 rounded-lg bg-leaf-100/60 px-4 py-3 text-[15px] text-leaf md:text-xl">
                  {plan.badge}
                </p>
                <ul className="mt-6 space-y-2 text-[16px] md:text-lg">
                  {plan.points.map((pt) => (
                    <li key={pt} className="flex gap-3"><span className="text-brand">✓</span>{pt}</li>
                  ))}
                </ul>
                {/* Full-width button with the note centred beneath it on phones,
                    side by side from md up, as the reference lays it out. */}
                <div className="mt-10 flex flex-col items-stretch gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
                  <a href={cta.href}
                    className="group flex items-center justify-center gap-2 rounded-full bg-night px-7 py-4 text-base font-semibold md:px-8 md:text-xl text-white transition hover:bg-brand md:inline-flex md:w-auto">
                    {cta.label} <Arrow />
                  </a>
                  <span className="text-center text-sm text-ink/50 md:text-left">{plan.note}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
