"use client";

import { useState } from "react";
import { technology } from "@/content/technology";
import { Reveal } from "./ui";
import { Eyebrow } from "./blocks";

const { title, lede, subtitle, prompt, systems, proof } = technology.alwaysOn;

/** /technology section 04 — switch the dependencies off and the home stays powered. */
export function AlwaysOn() {
  const [down, setDown] = useState<string[]>([]);
  const toggle = (id: string) => setDown((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const allDown = down.length === systems.length;

  return (
    <section className="bg-night px-6 py-[60px] md:py-[90px] md:px-[60px] text-cream">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <h2 className="h-display text-[26px] leading-[34px] md:text-5xl">{title}</h2>
          <p className="mt-5 text-lg text-cream/70 md:text-xl">{subtitle}</p>
          <p className="mt-2 text-lg font-semibold text-brand-100">{prompt}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="grid gap-4 sm:grid-cols-2">
            {systems.map((s) => {
              const off = down.includes(s.id);
              return (
                <button key={s.id} onClick={() => toggle(s.id)} aria-pressed={off}
                  className={`rounded-[24px] border p-6 text-left transition ${
                    off ? "border-red-400/40 bg-red-500/10" : "border-white/15 bg-white/5 hover:border-white/30"
                  }`}>
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-lg font-semibold">{s.label}</span>
                    <span className={`h-6 w-11 rounded-full p-0.5 transition ${off ? "bg-red-500/70" : "bg-brand"}`}>
                      <span className={`block h-5 w-5 rounded-full bg-white transition ${off ? "" : "translate-x-5"}`} />
                    </span>
                  </span>
                  <span className="mt-3 block text-sm text-cream/60">{s.text}</span>
                  <span className={`mt-3 block text-xs font-semibold uppercase tracking-wider ${off ? "text-red-300" : "text-brand-100/70"}`}>
                    {off ? "Switched off" : "Running"}
                  </span>
                </button>
              );
            })}
          </Reveal>

          <Reveal delay={0.1} className="flex">
            <div className="flex w-full flex-col justify-center rounded-[24px] bg-linear-to-br from-brand/20 to-transparent p-8 ring-1 ring-white/10">
              <p className="font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">{lede}</p>
              <p className="mt-4 text-lg text-cream/70">
                {down.length === 0
                  ? "Everything is up. Your home runs on sunlight and stores the rest."
                  : allDown
                    ? "Everything that could fail has failed. The battery still carries the house, and the inverter still switches over — no internet, no payment rail, no cloud required."
                    : `${down.length} of ${systems.length} dependencies are down. Your home has not noticed.`}
              </p>
              <p className="mt-8 flex items-center gap-3 text-lg font-semibold">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-brand" />
                </span>
                Home powered
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-16 rounded-[24px] bg-white/5 p-8 md:p-10">
          <Eyebrow tone="dark">{proof.eyebrow}</Eyebrow>
          <p className="mt-4 max-w-4xl text-lg text-cream/80 md:text-xl">{proof.text}</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {proof.stats.map((s) => (
              <div key={s.label}>
                <p className="font-[family-name:var(--font-display)] text-4xl font-semibold md:text-5xl">{s.value}</p>
                <p className="mt-1 text-lg text-cream/60">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
