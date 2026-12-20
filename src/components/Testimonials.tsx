import { site } from "@/content/site";
import { Reveal } from "./ui";

/* Section 08 of the reference: rgb(251,250,249) band, cards 610×360,
   white, radius 24, 68px side padding, 20px internal gap, scrolling marquee. */
export function Testimonials() {
  const { title, items } = site.testimonials;
  const loop = [...items, ...items]; // duplicated for a seamless marquee
  return (
    <section id="reviews" className="overflow-hidden bg-[linear-gradient(180deg,#f2f1f6_0%,#fbfaf9_110px,#fbfaf9_100%)] py-[60px] md:bg-[linear-gradient(180deg,#f2f1f6_0%,#fbfaf9_295px,#fbfaf9_100%)] md:py-[90px]">
      <BandDefs />
      <Reveal className="flex items-center justify-center">
        <DiamondBand className="hidden h-[60px] min-w-0 flex-1 md:block" />
        <h2 className="h-display w-full px-6 text-left text-[28px] leading-[36px] md:w-auto md:shrink-0 md:text-center md:text-[56px] md:leading-[60px]">
          {title.split(/(?<=\.)\s+/).map((line) => (
            <span key={line} className="block md:inline">{line} </span>
          ))}
        </h2>
        <DiamondBand className="hidden h-[60px] min-w-0 flex-1 md:block" />
      </Reveal>
      <div className="mt-8 flex w-max animate-marquee gap-6 md:mt-15 md:gap-5">
        {loop.map((t, i) => (
          <figure key={i} aria-hidden={i >= items.length}
            className="flex h-[360px] w-[272px] shrink-0 md:w-[min(85vw,610px)] flex-col items-center justify-center gap-5 rounded-[24px] bg-white px-8 text-center md:px-[68px]">
            <blockquote className="font-[family-name:var(--font-hand)] text-2xl leading-snug md:text-[36px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="text-lg font-semibold text-brand md:text-2xl">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* The faint lattice that flanks the heading in the reference: nested diamonds on a
   12×6 grid stepped 37 × 32.5 at 0.64 scale, but only on every other cell — a
   half-drop lattice of 6 motifs a row — stroked in pale lavender (#e7e1eb → #f2f1f6). */
const CELLS = Array.from({ length: 6 }, (_, r) =>
  Array.from({ length: 12 }, (_, c) => c).filter((c) => (c + r) % 2 === 0)
    .map((c) => ({ x: -8.14 + c * 37, y: -65 + r * 32.5 })),
).flat();
const RINGS = [
  "M 50 4 L 96 50 L 50 96 L 4 50 Z",
  "M 50 18 L 82 50 L 50 82 L 18 50 Z",
  "M 50 31.72 L 68.28 50 L 50 68.28 L 31.72 50 Z",
];

/** The cell and its gradient, declared once so both bands can reference them. */
function BandDefs() {
  return (
    <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
      <defs>
        <linearGradient id="dband" gradientUnits="userSpaceOnUse" x1="100.86" y1="99.11" x2="-0.86" y2="0.89">
          <stop offset="0" stopColor="#e7e1eb" />
          <stop offset="1" stopColor="#f2f1f6" />
        </linearGradient>
        <g id="dcell">
          {RINGS.map((d) => (
            <path key={d} d={d} fill="none" stroke="url(#dband)" strokeWidth="3"
              vectorEffect="non-scaling-stroke" strokeMiterlimit="16" strokeLinejoin="miter" strokeLinecap="square" />
          ))}
          <path d="M 50 40 L 60 50 L 50 60 L 40 50 Z" fill="url(#dband)" />
        </g>
      </defs>
    </svg>
  );
}

function DiamondBand({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 397.11 60" preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className ?? ""}`}>
      {CELLS.map(({ x, y }) => (
        <use key={`${x}:${y}`} href="#dcell" transform={`translate(${x} ${y}) scale(0.64)`} />
      ))}
    </svg>
  );
}
