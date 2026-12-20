"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Icons";

/* Geometry below is measured from the reference build, not eyeballed:
   strip  → h 74, bg sand, padding 14/24, shadow 0 1px 0 rgba(24,24,27,.08)
   bar    → inset-x 20, h 60, white, radius 30, padding 16 8 16 28, shadow 0 2px 8px rgba(0,0,0,.1)
   link   → radius 30, padding 8/16, DM Sans 16/600/-0.02em
   cta    → bg cream, radius 100, padding 10/18, gap 8                                        */

const Chevron = ({ open }: { open?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden
    className={`transition-transform ${open ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6" /></svg>
);

const linkCls = "rounded-[30px] px-4 py-2 text-base font-semibold -tracking-[0.02em] text-ink transition hover:bg-sand";

function CountryStrip({ onClose, innerRef }: { onClose: () => void; innerRef: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={innerRef} className="fixed inset-x-0 top-0 z-50 bg-sand px-6 py-3.5 shadow-[0_1px_0_0_rgba(24,24,27,0.08)]">
      {/* Phones stack it the way the reference does: the sentence wraps on its own
          row with the dismiss at its right, then the region picker and Continue. */}
      <div className="mx-auto flex max-w-[1366px] flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex items-start gap-3">
          <p className="flex-1 text-sm text-ink lg:truncate">
            Choose your region to see prices, system sizes and service hubs for your location.
          </p>
          <button onClick={onClose} aria-label="Dismiss"
            className="-mt-1 p-1 text-2xl leading-none text-ink/70 lg:hidden">×</button>
        </div>
        <div className="flex items-center gap-3 lg:gap-4">
          <select aria-label="Region"
            className="h-[46px] flex-1 rounded-[10px] border border-ink/15 bg-white px-3.5 py-[11px] text-sm outline-none lg:w-[180px] lg:flex-none">
            <option>Greater Accra</option><option>Ashanti</option><option>Western</option>
            <option>Central</option><option>Northern</option><option>Volta</option>
          </select>
          <button onClick={onClose} className="shrink-0 rounded-[10px] bg-ink px-[22px] py-3 text-[15px] font-medium text-cream">
            Continue
          </button>
          <button onClick={onClose} aria-label="Dismiss"
            className="hidden p-1 text-2xl leading-none text-ink/70 lg:block">×</button>
        </div>
      </div>
    </div>
  );
}

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [strip, setStrip] = useState(true);
  const stripRef = useRef<HTMLDivElement>(null);
  const [stripH, setStripH] = useState(74);
  const lastY = useRef(0);

  // Bar slides up by 150px on scroll down and returns on scroll up, as on the reference.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 120 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!dropOpen) return;
    const close = () => setDropOpen(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [dropOpen]);

  // The region strip wraps to two rows on phones, so its height drives both the
  // spacer and the nav's offset rather than a fixed number.
  useEffect(() => {
    const el = stripRef.current;
    if (!strip || !el) return;
    const read = () => setStripH(el.offsetHeight);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [strip]);

  return (
    <>
      {strip && (
        <>
          <CountryStrip innerRef={stripRef} onClose={() => setStrip(false)} />
          <div style={{ height: stripH }} aria-hidden />
        </>
      )}

      <header
        className={`fixed inset-x-5 z-50 transition-all duration-300 ${hidden && !menuOpen ? "-translate-y-[150px]" : ""}`}
        style={{ top: strip ? stripH + 20 : 20 }}
      >
        <nav className="relative flex h-15 items-center justify-between rounded-[30px] bg-white py-4 pl-7 pr-2 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
          <Link href="/" aria-label={site.brand} className="shrink-0 text-ink"><Logo /></Link>

          <ul className="hidden items-center gap-2 lg:flex">
            {site.nav.links.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
            <li className="relative">
              <button className={`${linkCls} flex items-center gap-1 pr-1.5`} aria-expanded={dropOpen}
                onClick={(e) => { e.stopPropagation(); setDropOpen(!dropOpen); }}>
                {site.nav.dropdown.label} <Chevron open={dropOpen} />
              </button>
              {dropOpen && (
                <ul className="absolute left-0 top-full mt-3 min-w-52 rounded-[24px] bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
                  {site.nav.dropdown.items.map((i) => (
                    <li key={i.label}>
                      <Link href={i.href} className="block rounded-[18px] px-4 py-2.5 font-medium text-ink hover:bg-sand">{i.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link href={site.nav.cta.href}
              className="hidden whitespace-nowrap rounded-[100px] bg-cream px-[18px] py-2.5 text-base font-semibold -tracking-[0.02em] text-ink transition hover:bg-sand sm:inline-block">
              {site.nav.cta.label}
            </Link>
            <button className="grid h-11 w-11 place-items-center rounded-full bg-sand text-ink transition hover:bg-cream lg:hidden" aria-label="Menu"
              aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <ul className="mt-2 space-y-1 rounded-[30px] bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.1)] lg:hidden">
            {[...site.nav.links, ...site.nav.dropdown.items].map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={() => setMenuOpen(false)}
                  className="block rounded-[24px] px-4 py-3 text-lg font-semibold text-ink hover:bg-sand">{l.label}</Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link href={site.nav.cta.href} onClick={() => setMenuOpen(false)}
                className="block rounded-full bg-brand px-4 py-3.5 text-center text-lg font-semibold text-white">
                {site.nav.cta.label}
              </Link>
            </li>
          </ul>
        )}
      </header>
    </>
  );
}
