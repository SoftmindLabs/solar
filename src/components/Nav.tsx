"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Icons";

/* Geometry below is measured from the reference build, not eyeballed:
   bar    → inset-x 20, h 60, white, radius 30, padding 16 8 16 28, shadow 0 2px 8px rgba(0,0,0,.1)
   link   → radius 30, padding 8/16, DM Sans 16/600/-0.02em
   cta    → bg cream, radius 100, padding 10/18, gap 8                                        */

const linkCls = "rounded-[30px] px-4 py-2 text-base font-semibold -tracking-[0.02em] text-ink transition hover:bg-sand";

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

  return (
    <>
      <header
        className={`fixed inset-x-5 top-5 z-50 transition-all duration-300 ${hidden && !menuOpen ? "-translate-y-[150px]" : ""}`}
      >
        <nav className="relative flex h-15 items-center justify-between rounded-[30px] bg-white py-4 pl-7 pr-2 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
          <Link href="/" aria-label={site.brand} className="shrink-0 text-ink"><Logo /></Link>

          <ul className="hidden items-center gap-2 lg:flex">
            {site.nav.links.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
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
            {site.nav.links.map((l) => (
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
