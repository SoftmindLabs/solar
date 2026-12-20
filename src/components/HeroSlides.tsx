"use client";

import { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type Slide = { src: string; mobile?: string };

const PHONE = "(max-width: 767px)";

/** One slide; phones get the `mobile` crop when there is one (only one file is downloaded). */
function SlidePicture({ slide, first, hidden }: { slide: Slide; first?: boolean; hidden?: boolean }) {
  const common = { alt: "", fill: true, sizes: "100vw", quality: 80 } as const;
  const { props: { srcSet: desktopSet, ...rest } } = getImageProps({ ...common, src: slide.src });
  const mobileSet = slide.mobile ? getImageProps({ ...common, src: slide.mobile }).props.srcSet : undefined;
  return (
    <picture>
      {mobileSet && <source media={PHONE} srcSet={mobileSet} />}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative background; alt="" comes from rest */}
      <img
        {...rest}
        srcSet={desktopSet}
        loading={first || hidden ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        aria-hidden={hidden || undefined}
        className={`object-cover ${slide.mobile ? "" : "object-[70%_center]"} ${hidden ? "pointer-events-none opacity-0" : ""}`}
      />
    </picture>
  );
}

/** Auto-advancing hero background: crossfade + slow zoom, with clickable dots. */
export function HeroSlides({ slides, interval = 6000 }: { slides: readonly Slide[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(t); // restarts the timer whenever the slide changes (incl. dot clicks)
  }, [index, slides.length, interval]);

  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: interval / 1000 + 1.2, ease: "linear" } }}
        >
          <SlidePicture slide={slides[index]} first={index === 0} />
        </motion.div>
      </AnimatePresence>

      {/* warm the next image so the crossfade never shows a blank frame */}
      {slides.length > 1 && <SlidePicture slide={slides[(index + 1) % slides.length]} hidden />}

      {/* The reference hero is a single backdrop, so the slide dots are omitted;
          slides still cross-fade on their own. */}
    </>
  );
}
