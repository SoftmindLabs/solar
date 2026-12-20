"use client";

import { motion, useInView, useMotionValue, animate } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fade + rise into view, like the Framer "appear" effect on the reference. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px 600px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Number that counts up once it scrolls into view. */
export function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const [text, setText] = useState((0).toFixed(decimals));
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, { duration: 1.8, ease: "easeOut" });
    const unsub = mv.on("change", (v) => setText(v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })));
    return () => { controls.stop(); unsub(); };
  }, [inView, mv, value, decimals]);
  return <span ref={ref}>{text}{suffix}</span>;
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
  const [p, setP] = useState(-1);

  useEffect(() => {
    const rail = self.current?.previousElementSibling as HTMLElement | null;
    if (!rail) return;
    const read = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setP(max > 8 ? rail.scrollLeft / max : -1);
    };
    read();
    rail.addEventListener("scroll", read, { passive: true });
    const ro = new ResizeObserver(read);
    ro.observe(rail);
    return () => {
      rail.removeEventListener("scroll", read);
      ro.disconnect();
    };
  }, []);

  const track = tone === "dark" ? "bg-ink/15" : "bg-white/25";
  const bar = tone === "dark" ? "bg-ink" : "bg-white";
  return (
    <div ref={self} aria-hidden
      className={`mx-auto mt-6 h-[3px] w-[104px] rounded-full md:hidden ${track} ${p < 0 ? "opacity-0" : ""} ${className}`}>
      <div className={`h-[3px] w-[34px] rounded-full ${bar}`}
        style={{ transform: `translateX(${Math.max(0, p) * 70}px)` }} />
    </div>
  );
}
