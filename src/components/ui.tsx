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
      viewport={{ once: true, margin: "-80px" }}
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
