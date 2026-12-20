"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { CountUp, Reveal } from "./ui";

const { title, filters, country, cityLabel, stats, growing, cities, places } = home.findUs;

/** Home section 04 / Storage section 03 — coverage map with filters above and counters below.
 *  The map panel is a styled placeholder: drop in a real map (MapLibre, Google) when keys exist. */
export function FindUs({ heading = title }: { heading?: string | readonly string[] }) {
  const [filter, setFilter] = useState<string>(filters[0]);
  const [city, setCity] = useState<string>("");
  const lines = typeof heading === "string" ? [heading] : heading;

  const shown = places.filter(
    (p) => (filter === "All" || p.kind === filter) && (!city || p.area.includes(city)),
  );

  return (
    <section id="coverage" className="scroll-mt-24 bg-[linear-gradient(180deg,#ecfdf5_0%,#e8edf3_22%,#e8edf3_70%,#eef2f7_100%)] px-6 py-[90px] md:px-[60px]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10">
        {/* Header: heading left in a narrow box so it wraps, faint chevrons right */}
        <Reveal className="flex items-center justify-between gap-10">
          <h2 className="h-display max-w-[501px] text-4xl md:text-[56px] md:leading-[60.48px] md:tracking-[-1.12px]">
            {lines.map((l) => <span key={l}>{l}</span>)}
          </h2>
          <Chevrons />
        </Reveal>

        <div className="flex flex-col items-end gap-6">
          <div className="flex w-full flex-col gap-5">
            {/* Filter row: region selects on the left, type chips on the right */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-[56px] items-center gap-2 rounded-full bg-cream px-6 text-base font-semibold">
                  <span aria-hidden>🇬🇭</span> {country}
                </span>
                <label className="sr-only" htmlFor="city">{cityLabel}</label>
                <select id="city" value={city} onChange={(e) => setCity(e.target.value)}
                  className="h-[56px] appearance-none rounded-full bg-cream px-6 text-base font-semibold outline-none ring-cge focus:ring-2">
                  <option value="">{cityLabel}</option>
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {filters.map((f) => (
                  <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter}
                    className={`flex h-[56px] items-center gap-2 rounded-full px-6 text-base font-semibold transition ${
                      f === filter ? "bg-night text-white" : "bg-cream text-ink hover:bg-white"
                    }`}>
                    <ChipIcon kind={f} />
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="relative h-[380px] overflow-hidden rounded-[24px] bg-white md:h-[458px]">
              <MapPlaceholder places={shown} />
            </Reveal>
          </div>

          {/* Counters sit bottom-right, under the map */}
          <Reveal delay={0.2} className="flex flex-wrap items-center justify-end gap-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <p className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-none tracking-tight md:text-[44px]">
                  <CountUp value={s.value} />
                </p>
                <p className="text-lg leading-[30px] text-ink/55 md:text-xl">{s.label}</p>
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <p className="h-[44px]" aria-hidden />
              <p className="text-lg leading-6 text-ink/40 md:text-xl">{growing}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Coloured disc that marks each location type on its filter chip. */
function ChipIcon({ kind }: { kind: string }) {
  if (kind === filters[0]) return null;
  const hub = kind === "Service hub";
  return (
    <span aria-hidden
      className={`flex h-6 w-6 items-center justify-center rounded-full ${hub ? "bg-orange" : "bg-cge"}`}>
      <svg viewBox="0 0 24 24" width="13" height="13" fill="#fff">
        {hub
          ? <path d="M21 6.5a5.5 5.5 0 0 1-7.4 5.2l-6 6a2.1 2.1 0 1 1-3-3l6-6A5.5 5.5 0 0 1 16.4 2l-3 3 2.1 2.1 3-3c.3.4.5 1 .5 1.4Z" />
          : <path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10 2.1 2.1m0-14.2-2.1 2.1m-10 10-2.1 2.1M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />}
      </svg>
    </span>
  );
}

/** Faint chevron field that fills the right half of the section header. */
function Chevrons() {
  return (
    <svg aria-hidden viewBox="0 0 715 124" width="715" height="124" fill="none"
      className="pointer-events-none hidden h-[124px] w-[715px] shrink-0 lg:block">
      {Array.from({ length: 13 }, (_, i) => 715 - i * 55).map((x, i) => (
        <path key={x} d={`M${x} 6 L${x + 46} 62 L${x} 118`} stroke="#18181b" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" opacity={0.1 - i * 0.007} />
      ))}
    </svg>
  );
}

/** Decorative stand-in for the interactive map. */
function MapPlaceholder({ places: pins }: { places: readonly { name: string; kind: string }[] }) {
  return (
    <>
      <svg aria-hidden viewBox="0 0 1320 458" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <rect width="1320" height="458" fill="#f1f1ef" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 34} x2="1320" y2={i * 34} stroke="#e4e4e2" strokeWidth="1" />
        ))}
        {Array.from({ length: 40 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 34} y1="0" x2={i * 34} y2="458" stroke="#e4e4e2" strokeWidth="1" />
        ))}
        <path d="M-20 300 Q 330 250 660 300 T 1340 280 L1340 478 L-20 478Z" fill="#e3ebe4" />
        <path d="M160 0 L300 458" stroke="#fff" strokeWidth="11" fill="none" />
        <path d="M-20 160 L1340 220" stroke="#fff" strokeWidth="11" fill="none" />
        <path d="M700 -10 L780 468" stroke="#fff" strokeWidth="7" fill="none" />
        <path d="M-20 360 Q 400 330 1340 390" stroke="#fff" strokeWidth="8" fill="none" />
        {pins.map((p, i) => {
          const cx = 120 + ((i * 167) % 1080);
          const cy = 70 + ((i * 113) % 310);
          return (
            <g key={p.name} filter="url(#pin)">
              <circle cx={cx} cy={cy} r="13" fill={p.kind === "Service hub" ? "#ea580c" : "#00a810"} />
              <circle cx={cx} cy={cy} r="4.5" fill="#fff" />
            </g>
          );
        })}
        <defs>
          <filter id="pin" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
          </filter>
        </defs>
      </svg>
      <div className="absolute bottom-5 right-5 flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.14)]">
        <span className="flex h-10 w-10 items-center justify-center border-b border-ink/10 text-xl leading-none text-ink/70">+</span>
        <span className="flex h-10 w-10 items-center justify-center text-xl leading-none text-ink/70">−</span>
      </div>
      <p className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-ink/70">
        {pins.length} locations shown
      </p>
    </>
  );
}
