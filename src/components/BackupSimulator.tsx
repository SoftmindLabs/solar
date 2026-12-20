"use client";

import { useState } from "react";
import { storage } from "@/content/storage";
import { Reveal } from "./ui";

const s = storage.simulator;

/** /storage — how long the battery lasts at a given load. Mirrors the reference's range simulator. */
export function BackupSimulator() {
  const [loadId, setLoadId] = useState<string>(s.loads[1].id);
  const [charge, setCharge] = useState(100);
  const [open, setOpen] = useState(false);

  const load = s.loads.find((l) => l.id === loadId)!;
  const usableKwh = (s.capacityKwh * s.usableShare * charge) / 100;
  const hours = usableKwh / (load.watts / 1000);
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);

  return (
    <section className="bg-sand pb-24 pt-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="rounded-[30px] bg-white p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">What is running</p>
              <div className="mt-5 space-y-3">
                {s.loads.map((l) => (
                  <button key={l.id} onClick={() => setLoadId(l.id)} aria-pressed={l.id === loadId}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition ${
                      l.id === loadId ? "bg-night text-white" : "bg-sand hover:bg-cream"
                    }`}>
                    <span>
                      <span className="block text-lg font-semibold">{l.label}</span>
                      <span className={`block text-sm ${l.id === loadId ? "text-white/60" : "text-ink/55"}`}>{l.detail}</span>
                    </span>
                    <span className="shrink-0 font-semibold">{l.watts} W</span>
                  </button>
                ))}
              </div>

              <label htmlFor="charge" className="mt-8 flex items-end justify-between gap-4 text-lg">
                <span>Battery charge when the grid goes</span>
                <span className="shrink-0 font-semibold">{charge}%</span>
              </label>
              <input id="charge" type="range" min={20} max={100} step={5} value={charge}
                onChange={(e) => setCharge(Number(e.target.value))}
                className="mt-3 h-8 w-full cursor-pointer appearance-none rounded-full bg-transparent
                  [&::-webkit-slider-runnable-track]:h-8 [&::-webkit-slider-runnable-track]:rounded-full
                  [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:w-12 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md
                  [&::-moz-range-thumb]:h-8 [&::-moz-range-thumb]:w-12 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white"
                style={{ background: `linear-gradient(to right, var(--color-leaf) ${((charge - 20) / 80) * 100}%, var(--color-leaf-100) ${((charge - 20) / 80) * 100}%)` }} />
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[30px] bg-leaf p-10 text-center text-cream">
              <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-lime-400/25 blur-3xl" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/30 blur-2xl" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">Backup time</p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-[56px] font-semibold leading-none">
                  {h}h {String(m).padStart(2, "0")}m
                </p>
                <p className="mt-3 text-xl">of {load.label.toLowerCase()} on a {s.capacityKwh} kWh pack</p>
                <hr className="mx-auto my-6 border-white/15" />
                <dl className="mx-auto grid max-w-sm grid-cols-2 gap-2 text-left text-sm">
                  <dt className="text-cream/70">Usable energy</dt><dd className="text-right font-semibold">{usableKwh.toFixed(1)} kWh</dd>
                  <dt className="text-cream/70">Average draw</dt><dd className="text-right font-semibold">{load.watts} W</dd>
                  <dt className="text-cream/70">Still reserved</dt><dd className="text-right font-semibold">{Math.round((1 - s.usableShare) * 100)}%</dd>
                </dl>
                <button onClick={() => setOpen(!open)} className="mt-8 rounded-full bg-white/15 px-6 py-3.5 text-lg font-semibold transition hover:bg-white/25">
                  {open ? "Hide assumptions" : s.howItWorks}
                </button>
                {open && <p className="mt-5 text-left text-sm text-cream/70">{s.note}</p>}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
