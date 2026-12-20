"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { CountUp, Reveal } from "./ui";

const { title, filters, country, cityLabel, stats, growing, cities, places } = home.findUs;

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Home section 04 / Storage section 03 — coverage map, filters and the location list.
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
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <h2 className="h-display text-4xl md:text-[56px]">
            {lines.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter}
              className={`rounded-full px-5 py-2.5 text-base font-semibold transition ${
                f === filter ? "bg-night text-white" : "bg-white text-ink hover:bg-cream"
              }`}>
              {f}
            </button>
          ))}
          <span className="ml-auto flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white px-5 py-2.5 text-base font-semibold">🇬🇭 {country}</span>
            <label className="sr-only" htmlFor="city">{cityLabel}</label>
            <select id="city" value={city} onChange={(e) => setCity(e.target.value)}
              className="rounded-full bg-white px-5 py-2.5 text-base font-semibold outline-none ring-brand focus:ring-2">
              <option value="">{cityLabel}</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="relative min-h-[380px] overflow-hidden rounded-[24px] bg-white lg:min-h-[458px]">
            <MapPlaceholder count={shown.length} />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="no-scrollbar max-h-[520px] space-y-3 overflow-y-auto pr-1">
              {shown.map((p) => (
                <li key={p.name} className="rounded-[20px] bg-white p-6">
                  <p className="text-xl font-semibold leading-tight">{p.name}</p>
                  <p className="mt-1 text-ink/55">{p.area}</p>
                  <p className="mt-3 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-600">{p.kind}</span>
                    <a href={mapsUrl(`${p.name} ${p.area}`)} target="_blank" rel="noreferrer"
                      className="text-base font-semibold text-brand-600 hover:text-brand">Get directions →</a>
                  </p>
                </li>
              ))}
              {shown.length === 0 && <li className="rounded-[20px] bg-white p-6 text-ink/60">No locations match that filter yet.</li>}
            </ul>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-end gap-x-16 gap-y-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-[44px]">
                <CountUp value={s.value} />
              </p>
              <p className="text-lg text-ink/55 md:text-xl">{s.label}</p>
            </Reveal>
          ))}
          <p className="text-lg text-ink/45 md:text-xl">{growing}</p>
        </div>
      </div>
    </section>
  );
}

/** Decorative stand-in for the interactive map. */
function MapPlaceholder({ count }: { count: number }) {
  return (
    <>
      <svg aria-hidden viewBox="0 0 600 460" className="absolute inset-0 h-full w-full">
        <rect width="600" height="460" fill="#f1f1ef" />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 34} x2="600" y2={i * 34} stroke="#e4e4e2" strokeWidth="1" />
        ))}
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 34} y1="0" x2={i * 34} y2="460" stroke="#e4e4e2" strokeWidth="1" />
        ))}
        <path d="M-20 300 Q 150 250 300 300 T 640 280 L640 480 L-20 480Z" fill="#e3ebe4" />
        <path d="M60 0 L140 460" stroke="#ffffff" strokeWidth="11" fill="none" />
        <path d="M-20 160 L620 220" stroke="#ffffff" strokeWidth="11" fill="none" />
        <path d="M300 -10 L360 470" stroke="#ffffff" strokeWidth="7" fill="none" />
        {[[160, 120, 0], [250, 200, 1], [330, 150, 0], [410, 250, 0], [200, 310, 1],
          [470, 160, 0], [120, 230, 0], [360, 330, 1], [520, 300, 0], [90, 380, 0]].map(([cx, cy, kind], i) => (
          <g key={i} filter="url(#pin)">
            <circle cx={cx} cy={cy} r="13" fill={kind ? "#ea580c" : "#3038fc"} />
            <circle cx={cx} cy={cy} r="4.5" fill="#fff" />
          </g>
        ))}
        <defs>
          <filter id="pin" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
          </filter>
        </defs>
      </svg>
      <p className="absolute bottom-4 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-ink/70">
        {count} locations shown · interactive map to be connected
      </p>
    </>
  );
}
