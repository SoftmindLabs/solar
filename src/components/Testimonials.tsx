import { site } from "@/content/site";
import { Reveal } from "./ui";

/* Section 08 of the reference: rgb(251,250,249) band, cards 610×360,
   white, radius 24, 68px side padding, 20px internal gap, scrolling marquee. */
export function Testimonials() {
  const { title, items } = site.testimonials;
  const loop = [...items, ...items]; // duplicated for a seamless marquee
  return (
    <section id="reviews" className="overflow-hidden bg-mist py-[90px]">
      <Reveal className="px-6 text-center">
        <h2 className="h-display text-4xl md:text-[56px]">{title}</h2>
      </Reveal>
      <div className="mt-15 flex w-max animate-marquee gap-5">
        {loop.map((t, i) => (
          <figure key={i} aria-hidden={i >= items.length}
            className="flex h-[360px] w-[min(85vw,610px)] shrink-0 flex-col items-center justify-center gap-5 rounded-[24px] bg-white px-8 text-center md:px-[68px]">
            <blockquote className="font-[family-name:var(--font-hand)] text-2xl leading-snug md:text-[36px]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="text-2xl font-semibold text-brand">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
