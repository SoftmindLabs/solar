"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Link from "next/link";
import { Logo } from "./Icons";

const Chevron = ({ open }: { open?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden
    className={`transition-transform ${open ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6" /></svg>
);

const linkCls = "rounded-[30px] px-4 py-2 text-base font-semibold tracking-[-0.02em] text-ink transition hover:bg-sand";

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const lastY = useRef(0);

  // Floating bar slides away on scroll down, returns on scroll up (as on the reference).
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

  return (
    <header className={`fixed inset-x-0 top-5 z-50 px-5 transition-transform duration-300 ${hidden && !menuOpen ? "-translate-y-[calc(100%+2rem)]" : ""}`}>
      <nav className="relative mx-auto flex h-15 items-center justify-between rounded-[30px] bg-white py-4 pl-7 pr-2 shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
        <Link href="/" aria-label={site.brand} className="text-ink"><Logo /></Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
          {site.nav.links.map((l) => (
            <li key={l.href}><a href={l.href} className={linkCls}>{l.label}</a></li>
          ))}
          <li className="relative">
            <button className={`${linkCls} flex items-center gap-1 pr-1.5`} aria-expanded={dropOpen}
              onClick={(e) => { e.stopPropagation(); setDropOpen(!dropOpen); }}>
              {site.nav.dropdown.label} <Chevron open={dropOpen} />
            </button>
            {dropOpen && (
              <ul className="absolute left-0 top-full mt-3 min-w-48 rounded-2xl bg-white p-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
                {site.nav.dropdown.items.map((i) => (
                  <li key={i.label}><a href={i.href} className="block rounded-xl px-4 py-2.5 font-medium text-ink hover:bg-sand">{i.label}</a></li>
                ))}
              </ul>
            )}
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <a href={site.nav.cta.href} className="hidden whitespace-nowrap rounded-full bg-cream sm:inline-block px-4.5 py-2.5 text-base font-semibold tracking-[-0.02em] text-ink transition hover:bg-sand">
            {site.nav.cta.label}
          </a>
          <button className="grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} /></svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="mt-2 space-y-1 rounded-3xl bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.1)] lg:hidden">
          {[...site.nav.links, ...site.nav.dropdown.items].map((l) => (
            <li key={l.label}><a href={l.href} onClick={() => setMenuOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-sand">{l.label}</a></li>
          ))}
          <li className="pt-2 sm:hidden">
            <a href={site.nav.cta.href} onClick={() => setMenuOpen(false)} className="block rounded-full bg-sun px-4 py-3.5 text-center text-lg font-semibold text-white">
              {site.nav.cta.label}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
