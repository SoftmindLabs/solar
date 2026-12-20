import Image from "next/image";
import { product } from "@/content/product";
import { Reveal } from "./ui";
import { SectionHead, SpecRow, PointGrid, FeatureRows, ArrowLink } from "./blocks";

/** 01 — spec row under the hero. */
export function ProductSpecs() {
  const { eyebrow, items, disclaimer } = product.specs;
  return (
    <section className="bg-night py-16 text-cream">
      <p className="text-center text-lg font-semibold uppercase tracking-wide text-brand-100/80">{eyebrow}</p>
      <SpecRow items={items} tone="dark" className="mx-auto mt-10 max-w-[1320px]" />
      <p className="mx-auto mt-10 max-w-xl px-6 text-center text-sm text-cream/45">{disclaimer}</p>
    </section>
  );
}

/** 02 — three alternating highlight rows. */
export function ProductHighlights() {
  const { title, items } = product.highlights;
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <SectionHead title={title} className="px-6" />
      <div className="mt-16"><FeatureRows items={items} /></div>
    </section>
  );
}

/** 04 — engineering points plus the power-mode selector. */
export function Engineering() {
  const { title, points, modes, image } = product.engineering;
  return (
    <section className="bg-night px-6 py-[60px] md:py-[90px] md:px-[60px] text-cream">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
        </Reveal>
        <div className="mt-14"><PointGrid items={points} columns={3} tone="dark" /></div>

        <div className="mt-20 grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative aspect-4/3 overflow-hidden rounded-[30px]">
            <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="h-display text-2xl md:text-[32px]">
              {modes.title.map((l) => <span key={l} className="block">{l}</span>)}
            </h3>
            <ul className="mt-8 space-y-4">
              {modes.items.map((m) => (
                <li key={m.label} className="flex items-baseline gap-4 border-b border-white/10 pb-4">
                  <span className="min-w-24 text-xl font-semibold text-brand-100">{m.label}</span>
                  <span className="text-lg text-cream/65">{m.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 05 — design cards. */
export function DesignSection() {
  const { title, subtitle, items } = product.design;
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <SectionHead title={title} subtitle={subtitle} className="px-6" />
      <div className="mx-auto mt-14 grid max-w-[1320px] gap-6 px-6 md:grid-cols-3">
        {items.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.08} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-white">
              <div className="relative aspect-4/3">
                <Image src={d.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-medium leading-tight tracking-tight md:text-[32px]">{d.title}</h3>
                <p className="mt-3 text-lg text-ink/60">{d.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** 06 — everyday utility. */
export function UtilitySection() {
  const { title, items, image } = product.utility;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} align="left" />
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="relative aspect-4/3 overflow-hidden rounded-[30px]">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-6">
              {items.map((u) => (
                <li key={u.title} className="border-b border-ink/10 pb-6">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-[30px]">{u.title}</h3>
                  <p className="mt-2 text-lg text-ink/60">{u.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 09 — warranty and protection. */
export function Protection() {
  const { title, subtitle, items, cta, note } = product.protection;
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} subtitle={subtitle} align="left" />
        <div className="mt-12"><PointGrid items={items} columns={3} tone="card" /></div>
        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <ArrowLink href={cta.href}>{cta.label}</ArrowLink>
          <p className="max-w-xl text-sm text-ink/50">{note}</p>
        </Reveal>
      </div>
    </section>
  );
}
