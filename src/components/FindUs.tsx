"use client";

import { useRef, useState } from "react";
import { home } from "@/content/home";
import { CountUp, Reveal, RailProgress } from "./ui";

const { title, filters, country, cityLabel, stats, growing, cities, places } = home.findUs;

const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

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
    <section id="coverage" className="scroll-mt-24 bg-[linear-gradient(180deg,#ecfdf5_0%,#e8edf3_22%,#e8edf3_70%,#eef2f7_100%)] px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10">
        {/* Header: heading left in a narrow box so it wraps, faint chevrons right */}
        <Reveal className="flex items-center justify-between gap-10">
          <h2 className="h-display max-w-[501px] text-[28px] leading-[36px] md:text-[56px] md:leading-[60.48px] md:tracking-[-1.12px]">
            {lines.map((l) => <span key={l}>{l}</span>)}
          </h2>
          <Chevrons />
        </Reveal>

        <div className="flex flex-col items-end gap-6">
          <div className="flex w-full flex-col gap-5">
            {/* Filter row: region selects on the left, type chips on the right */}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {/* The two pickers split the row on phones, as in the reference */}
              <div className="flex items-center gap-3">
                <span className="flex h-[56px] flex-1 items-center justify-between gap-2 rounded-full bg-cream px-5 text-[15px] font-semibold md:flex-none md:justify-start md:px-6 md:text-base">
                  <span className="flex items-center gap-2"><span aria-hidden>🇬🇭</span> {country}</span>
                  <SelectChevron />
                </span>
                <label className="sr-only" htmlFor="city">{cityLabel}</label>
                <div className="relative flex-1 md:flex-none">
                  <select id="city" value={city} onChange={(e) => setCity(e.target.value)}
                    className="h-[56px] w-full appearance-none rounded-full bg-cream pl-5 pr-10 text-[15px] font-semibold outline-none ring-cge focus:ring-2 md:pl-6 md:text-base">
                    <option value="">{cityLabel}</option>
                    {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2"><SelectChevron /></span>
                </div>
              </div>

              <div className="no-scrollbar -mx-6 flex items-center gap-3 overflow-x-auto px-6 md:mx-0 md:px-0">
                {filters.map((f) => (
                  <button key={f} onClick={() => setFilter(f)} aria-pressed={f === filter}
                    className={`flex h-[56px] shrink-0 items-center gap-2 rounded-full px-6 text-base font-semibold transition ${
                      f === filter ? "bg-night text-white" : "bg-cream text-ink hover:bg-white"
                    }`}>
                    <ChipIcon kind={f} />
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {city ? (
              <PlaceRail places={shown} />
            ) : (
              <Reveal delay={0.1} className="relative h-[380px] overflow-hidden rounded-[24px] bg-white md:h-[458px]">
                <MapPlaceholder places={shown} />
              </Reveal>
            )}
          </div>

          {/* Counters sit bottom-right, under the map */}
          <Reveal delay={0.2} className="w-full md:w-auto">
            <div className="flex items-stretch justify-center gap-6 md:justify-end md:gap-10">
              {stats.map((s, i) => (
                <div key={s.label}
                  className={`flex flex-1 flex-col items-center gap-2 text-center md:flex-none md:items-start md:text-left ${i === 0 ? "border-ink/10 max-md:border-r max-md:pr-6" : ""}`}>
                  <p className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-none tracking-tight md:text-[44px]">
                    <CountUp value={s.value} />
                  </p>
                  <p className="text-lg leading-[30px] text-ink/55 md:text-xl">{s.label}</p>
                </div>
              ))}
              <div className="hidden flex-col gap-2 md:flex">
                <p className="h-[44px]" aria-hidden />
                <p className="text-lg leading-6 text-ink/40 md:text-xl">{growing}</p>
              </div>
            </div>
            <p className="mt-6 text-center text-lg leading-6 text-ink/40 md:hidden">{growing}</p>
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
      className="pointer-events-none hidden h-[124px] w-[715px] min-w-0 lg:block">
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

/** Horizontal rail of location cards with arrow paging, as the reference shows
 *  once a city is chosen: white card, coloured icon disc, name, area, directions pill. */
function PlaceRail({ places: list }: { places: readonly { name: string; area: string; kind: string }[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const page = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  if (list.length === 0) {
    return (
      <div className="flex h-[380px] items-center justify-center rounded-[24px] bg-white text-ink/60 md:h-[458px]">
        No locations match that filter yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <ul ref={rail} className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1">
        {list.map((p) => (
          <li key={p.name}
            className="flex h-[368px] w-[280px] shrink-0 snap-start flex-col rounded-[24px] bg-white p-10 md:w-[340px]">
            <span aria-hidden
              className={`flex h-[75px] w-[75px] items-center justify-center rounded-full ${p.kind === "Service hub" ? "bg-orange" : "bg-cge"}`}>
              <PinGlyph hub={p.kind === "Service hub"} />
            </span>
            <p className="mt-8 font-[family-name:var(--font-display)] text-[26px] font-semibold leading-tight md:text-[30px]">
              {p.name}
            </p>
            <p className="mt-3 text-lg text-ink/55 md:text-xl">{p.area}</p>
            <a href={mapsUrl(`${p.name} ${p.area}`)} target="_blank" rel="noreferrer"
              className="mt-auto flex h-[55px] w-fit items-center gap-3 rounded-full bg-sand px-7 text-lg font-semibold transition hover:bg-cream">
              <DirectionsGlyph />
              Get directions
            </a>
          </li>
        ))}
      </ul>
      <RailProgress />
      <div className="hidden items-center gap-3 md:flex">
        <button onClick={() => page(-1)} aria-label="Previous locations"
          className="flex h-[43px] w-[43px] items-center justify-center rounded-full bg-ink/20 text-white transition hover:bg-ink/30">
          <Chevron dir="left" />
        </button>
        <button onClick={() => page(1)} aria-label="Next locations"
          className="flex h-[43px] w-[43px] items-center justify-center rounded-full bg-night text-white transition hover:bg-ink">
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  );
}

function PinGlyph({ hub }: { hub: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden>
      {hub
        ? <path d="M21 6.5a5.5 5.5 0 0 1-7.4 5.2l-6 6a2.1 2.1 0 1 1-3-3l6-6A5.5 5.5 0 0 1 16.4 2l-3 3 2.1 2.1 3-3c.3.4.5 1 .5 1.4Z" fill="#fff" />
        : <path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10 2.1 2.1m0-14.2-2.1 2.1m-10 10-2.1 2.1M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

function DirectionsGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
      <path d="m12 2 10 10-10 10L2 12 12 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.5 14v-2.5a2 2 0 0 1 2-2H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m13 7.5 2.5 2-2.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden
      className={dir === "left" ? "rotate-180" : ""}>
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SelectChevron() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden className="shrink-0 text-ink/60">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
