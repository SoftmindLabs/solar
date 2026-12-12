import { site } from "@/content/site";
import { Reveal } from "./ui";

export function Testimonials() {
  const { title, items } = site.testimonials;
  const loop = [...items, ...items]; // duplicated for seamless marquee
  return (
    <section id="reviews" className="overflow-hidden bg-cream py-24">
      <Reveal className="px-6 text-center">
        <h2 className="h-display text-4xl md:text-[56px]">{title}</h2>
      </Reveal>
      <div className="mt-14 flex w-max animate-marquee gap-5">
        {loop.map((t, i) => (
          <figure key={i} aria-hidden={i >= items.length} className="w-[min(85vw,600px)] shrink-0 rounded-[24px] bg-white px-8 py-10 text-center md:px-12 md:py-14">
            <blockquote className="font-[family-name:var(--font-hand)] text-2xl leading-snug md:text-3xl">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-5 text-xl font-semibold text-sun-600">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
