"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Reveal, Arrow } from "./ui";
import { Coins, Wallet } from "./SavingsArt";

const s = site.savings;
const money = (n: number) => `${site.currency}${Math.round(n).toLocaleString("en-US")}`;

function estimate(bill: number) {
  const monthly = bill * s.offset;
  let lifetime = 0;
  for (let y = 0; y < s.years; y++) lifetime += monthly * 12 * (1 + s.utilityInflation) ** y;
  const kwhPerMonth = bill / s.pricePerKwh;
  const systemKw = kwhPerMonth / (30 * s.sunHours * 0.8);
  return { monthly, lifetime, systemKw };
}

export function SavingsCalculator() {
  const [bill, setBill] = useState<number>(s.defaultBill);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const { monthly, lifetime, systemKw } = estimate(bill);
  const pct = ((bill - s.min) / (s.max - s.min)) * 100;

  return (
    <section id="savings" className="bg-mint-50 px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 md:gap-12 md:px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">{s.title[0]}<br />{s.title[1]}</h2>
          <p className="mt-3 text-[17px] leading-[26px] text-ink/60 md:mt-4 md:text-xl">{s.subtitle}</p>
          <div className="mt-8 flex items-baseline justify-between gap-4 text-[15px] md:mt-14 md:text-xl">
            <label htmlFor="bill">{s.question}</label>
            <span className="shrink-0 font-semibold">{money(bill)}/mo</span>
          </div>
          <input
            id="bill" type="range" min={s.min} max={s.max} step={s.step} value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="mt-4 h-10 w-full cursor-pointer appearance-none rounded-full bg-transparent
              [&::-webkit-slider-runnable-track]:h-10 [&::-webkit-slider-runnable-track]:rounded-full
              [&::-webkit-slider-thumb]:mt-0 [&::-webkit-slider-thumb]:h-10 [&::-webkit-slider-thumb]:w-14 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md
              [&::-moz-range-thumb]:h-10 [&::-moz-range-thumb]:w-14 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white"
            style={{ background: `linear-gradient(to right, var(--color-leaf) ${pct}%, var(--color-leaf-100) ${pct}%)` }}
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-[24px] bg-leaf px-6 pb-7 pt-8 text-center text-cream md:px-10 md:pb-9 md:pt-10">
            <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-lime-400/25 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/30 blur-2xl" />

            {/* Coins off the top-left corner and a wallet past the right edge,
                placed where the reference puts them (-28/+22 and 78%/34%). */}
            <Coins className="absolute -left-7 top-[22px] hidden md:block" />
            <Wallet className="absolute left-[70%] top-[30%] hidden rotate-[-20deg] md:block" />
            <div className="relative">
              <div className="font-[family-name:var(--font-display)] text-[38px] font-semibold leading-none md:text-[56px]">{money(monthly)}</div>
              <p className="mt-3 text-xl">saved every month with solar</p>
              <hr className="mx-auto my-6 border-white/15" />
              <p className="font-[family-name:var(--font-hand)] text-2xl font-bold text-gold">Over {s.years} years, that&apos;s</p>
              <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-gold">{money(lifetime)} saved!!</p>
              {/* the hand-drawn gold swoosh the reference sets under this line */}
              {/* eslint-disable-next-line @next/next/no-img-element -- small static decoration */}
              <img src="/underline.png" alt="" aria-hidden className="pointer-events-none mx-auto mt-1 h-[23px] w-[240px] select-none" />
              {showBreakdown && (
                <dl className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-2 rounded-2xl bg-white/10 p-4 text-left text-sm">
                  <dt className="text-cream/70">Suggested system</dt><dd className="text-right font-semibold">{systemKw.toFixed(1)} kW</dd>
                  <dt className="text-cream/70">Yearly savings</dt><dd className="text-right font-semibold">{money(monthly * 12)}</dd>
                  <dt className="text-cream/70">Bill offset</dt><dd className="text-right font-semibold">{Math.round(s.offset * 100)}%</dd>
                </dl>
              )}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <button onClick={() => setShowBreakdown(!showBreakdown)} className="group rounded-full bg-white/12 px-8 py-5 text-lg font-semibold transition hover:bg-white/20">
                  {showBreakdown ? "Hide breakdown" : "Full breakdown"} <Arrow />
                </button>
                <a href="#quote" className="group rounded-full bg-white px-8 py-5 text-lg font-semibold text-ink transition hover:bg-cream">
                  Get free quote <Arrow />
                </a>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-center text-xs text-ink/50">{s.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  );
}
