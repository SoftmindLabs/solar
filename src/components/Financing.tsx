"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { home } from "@/content/home";
import { Reveal, Arrow } from "./ui";

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Bolt = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="shrink-0">
    <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z" />
  </svg>
);

/* Section 06 of the reference. The workshop photo that opens section 07 rises behind
   this section, so the background is lilac fading to transparent rather than a solid
   fill — that is what makes the two read as one continuous image instead of a seam. */
export function Financing() {
  const { title, subtitle, plans, cta } = site.financing;
  const [active, setActive] = useState<string>(plans[0].id);
  const plan = plans.find((p) => p.id === active)!;

  return (
    <section
      id="financing"
      className="relative z-10 px-6 py-[60px] md:px-[60px] md:py-[90px]
                 bg-[linear-gradient(180deg,#f2f1f5_0%,#f2f1f5_62%,rgba(242,241,245,0)_100%)]
                 md:bg-[linear-gradient(180deg,#f2f1f5_0%,#f2f1f5_7%,rgba(242,241,245,0)_100%)]"
    >
      <div className="relative mx-auto grid max-w-[1320px] items-start gap-8 md:gap-12 md:px-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">{title}</h2>
          <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-ink/60 md:mt-5 md:text-xl">{subtitle}</p>
          {/* The reference carries the same region pill here as in Find us. */}
          <label className="mt-7 flex h-[56px] w-full cursor-pointer items-center justify-between gap-2 rounded-full bg-white px-5 text-[15px] font-semibold shadow-sm md:mt-8 md:h-auto md:w-fit md:gap-3 md:py-3 md:text-base">
            <span>{home.findUs.country}</span>
            <Chevron />
          </label>
        </Reveal>

        {/* On phones the tabs sit on the band and the white panel starts below them;
            from md up the reference wraps both in one card. */}
        <Reveal delay={0.15} className="min-w-0 md:rounded-[24px] md:bg-white md:p-10 md:shadow-xl md:shadow-black/5">
          <div role="tablist"
            className="no-scrollbar -mx-6 flex gap-3 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {plans.map((p) => (
              <button key={p.id} role="tab" aria-selected={p.id === active} onClick={() => setActive(p.id)}
                className={`shrink-0 rounded-full px-6 py-3 text-base font-semibold transition md:text-lg md:font-medium ${
                  p.id === active
                    ? "bg-brand text-white"
                    : "bg-white text-brand-600 shadow-sm hover:bg-brand-50 md:bg-brand-50 md:shadow-none md:hover:bg-brand-100"
                }`}>
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[24px] bg-white p-6 shadow-xl shadow-black/5 md:mt-0 md:rounded-none md:bg-transparent md:p-0 md:shadow-none">
            <AnimatePresence mode="wait">
              <motion.div key={plan.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="text-[17px] text-ink/60 md:mt-8 md:text-xl">Starts from</p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-[family-name:var(--font-display)] text-xl font-semibold md:text-3xl">{site.currency}</span>
                  <span className="font-[family-name:var(--font-display)] text-[40px] font-semibold tracking-tight md:text-6xl">{plan.from}</span>
                  <span className="text-xl text-ink/60 md:text-3xl">{plan.unit}</span>
                </p>
                <p className="mt-6 flex items-center gap-2 rounded-lg bg-leaf-100/60 px-4 py-3 text-[15px] text-leaf md:text-xl">
                  <Bolt /> {plan.badge}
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
                    className="group flex items-center justify-center gap-2 rounded-full bg-night px-7 py-4 text-base font-semibold text-white transition hover:bg-brand md:inline-flex md:w-auto md:px-8 md:text-xl">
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
