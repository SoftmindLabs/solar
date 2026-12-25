"use client";

import { useInView, useMotionValue, animate } from "motion/react";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

/**
 * Fade + rise into view.
 *
 * Three rules keep the page reading as one surface rather than as a stack of
 * separately-animating parts:
 *
 *  1. A section arrives together. When any element in a <section> crosses the
 *     trigger line, every other reveal in that section comes with it, offset only
 *     by its own small delay. Before this, a heading would land, then its cards
 *     would trickle in one by one — which is what made the page feel assembled
 *     from pieces.
 *  2. Nothing animates that the reader is not going to watch arrive. If a fast
 *     scroll carried an element past the middle of the viewport before the
 *     observer fired, or the page is being flicked rather than read, it snaps in.
 *     Fading content in behind a reader who has already passed it is what reads
 *     as lag.
 *  3. One shared IntersectionObserver for all ~110 reveals, and the movement is a
 *     CSS transition on the compositor rather than per-element JS.
 */
const REVEALED = "is-in";
const INSTANT = "reveal-now";

/** Above this the page is being skimmed rather than read (px/s). Roughly one
 *  viewport per second — past that, content should simply be there. */
const FLICK = 850;

let observer: IntersectionObserver | null = null;
let userScrolled = false;
let lastY = 0;
let lastT = 0;
let speed = 0;

function trackScroll() {
  const now = performance.now();
  const y = window.scrollY;
  const dt = now - lastT;
  if (dt > 0 && lastT) {
    // Smoothed, so one sharp wheel notch during a slow read does not count as a skim.
    const sample = (Math.abs(y - lastY) / dt) * 1000;
    speed = speed * 0.6 + sample * 0.4;
  }
  lastY = y;
  lastT = now;
  userScrolled = true;
}

/** Scroll speed right now; a stale reading means the page has come to rest. */
function currentSpeed() {
  return performance.now() - lastT < 120 ? speed : 0;
}

function show(node: Element) {
  if (node.classList.contains(REVEALED)) return;
  const tooLate = node.getBoundingClientRect().top < window.innerHeight * 0.5;
  if (userScrolled && (tooLate || currentSpeed() > FLICK)) {
    node.classList.add(INSTANT);
  }
  node.classList.add(REVEALED);
  observer?.unobserve(node);
}

function revealGroup(el: Element) {
  show(el);
  const section = el.closest("section");
  if (!section) return;
  // Bring the rest of the section with it, but not content so far below that it
  // would never be seen arriving — long sections keep their own cadence.
  const limit = window.innerHeight * 2;
  for (const node of section.querySelectorAll(`.reveal:not(.${REVEALED})`)) {
    if (node.getBoundingClientRect().top > limit) continue;
    show(node);
  }
}

function sharedObserver() {
  if (!observer) {
    window.addEventListener("scroll", trackScroll, { passive: true });
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) revealGroup(entry.target);
        }
      },
      { rootMargin: "0px 600px 120px 600px" },
    );
  }
  return observer;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add(REVEALED);
      return;
    }
    const io = sharedObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const stagger = Math.min(delay, 0.3) * 0.55;
  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      style={stagger ? ({ "--reveal-delay": `${stagger.toFixed(3)}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Number that counts up once it scrolls into view.
 *
 * The running value is written straight to the DOM node. Driving it through state
 * re-rendered React on every frame for 1.8s — with four counters in a row that was
 * enough to stutter the scroll exactly as those sections came into view.
 */
export function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 140px 0px" });
  const mv = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    const format = (v: number) =>
      v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(value);
      return;
    }
    const unsub = mv.on("change", (v) => { el.textContent = format(v); });
    const controls = animate(mv, value, { duration: 1.8, ease: "easeOut" });
    return () => { controls.stop(); unsub(); };
  }, [inView, mv, value, decimals]);

  return <>
    <span ref={ref}>{(0).toFixed(decimals)}</span>{suffix}
  </>;
}

export function Arrow() {
  return <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>;
}

/**
 * The scroll indicator the reference puts under every rail on phones: a short
 * dark bar on a light track. Attaches to its immediately preceding sibling, so
 * it works as a leaf in both server and client sections — just drop it right
 * after the scrolling element. Arrow buttons are desktop-only in the reference.
 */
export function RailProgress({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const self = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = self.current;
    const thumb = bar.current;
    const rail = host?.previousElementSibling as HTMLElement | null;
    if (!host || !thumb || !rail) return;

    let max = 0;
    let queued = false;
    const paint = () => {
      queued = false;
      const p = max > 8 ? rail.scrollLeft / max : -1;
      host.style.opacity = p < 0 ? "0" : "1";
      thumb.style.transform = `translate3d(${Math.max(0, p) * 70}px,0,0)`;
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    const measure = () => { max = rail.scrollWidth - rail.clientWidth; paint(); };

    measure();
    rail.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(rail);
    return () => {
      rail.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const track = tone === "dark" ? "bg-ink/15" : "bg-white/25";
  const fill = tone === "dark" ? "bg-ink" : "bg-white";
  return (
    <div ref={self} aria-hidden style={{ opacity: 0 }}
      className={`mx-auto mt-6 h-[3px] w-[104px] rounded-full transition-opacity md:hidden ${track} ${className}`}>
      <div ref={bar} className={`h-[3px] w-[34px] rounded-full ${fill}`} />
    </div>
  );
}

/**
 * The current year, corrected against the visitor's own clock.
 *
 * The footer's copyright sits in prerendered HTML, so the year is fixed at build
 * time: a site built in December would keep showing the old year into January
 * until something regenerated the page — which never happens on a static host.
 * This starts from the server's value, so the first client render matches the
 * markup and hydration stays clean, then re-reads the clock on mount.
 */
const neverChanges = () => () => {};
const readYear = () => new Date().getFullYear();

export function CurrentYear({ fallback }: { fallback: number }) {
  // useSyncExternalStore, not setState in an effect: it serves `fallback` while
  // rendering on the server and through hydration, then switches to the browser
  // clock — the one API that reads a client-only value without a mismatch.
  const year = useSyncExternalStore(neverChanges, readYear, () => fallback);
  return <>{year}</>;
}
