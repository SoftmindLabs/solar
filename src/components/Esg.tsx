import Image from "next/image";
import { esg } from "@/content/esg";
import { Reveal } from "./ui";
import { SectionHead, PointGrid, FeatureRows, Eyebrow } from "./blocks";

/** 01 — the four-pillar framework. */
export function Pillars() {
  const { title, subtitle, items } = esg.pillars;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} subtitle={subtitle} align="left" />
        <div className="mt-12"><PointGrid items={items} columns={4} tone="card" numbered /></div>
      </div>
    </section>
  );
}

/** 02 — measured environmental progress. */
export function MeasuredProgress() {
  const { title, subtitle, items, image } = esg.progress;
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative aspect-4/3 overflow-hidden rounded-[30px]">
            <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="h-display text-[26px] leading-[34px] md:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-ink/65 md:text-xl">{subtitle}</p>
          </Reveal>
        </div>
        <div className="mt-12"><PointGrid items={items} columns={2} tone="card" /></div>
      </div>
    </section>
  );
}

/** 03 — founder's note. */
export function FounderNote() {
  const { quote, name, role, image } = esg.founder;
  return (
    <section className="bg-night px-6 py-[60px] md:py-[90px] md:px-[60px] text-cream">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-6 md:grid-cols-[1fr_2fr] md:gap-16">
        <Reveal className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full md:w-full md:rounded-[30px]">
          <Image src={image} alt="" fill sizes="(min-width: 768px) 30vw, 12rem" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="h-display text-2xl font-medium leading-snug md:text-[40px]">&ldquo;{quote}&rdquo;</blockquote>
          <p className="mt-8 text-2xl font-semibold">{name}</p>
          <p className="text-lg text-cream/60">{role}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** 04 — people and communities. */
export function PeopleCommunities() {
  const { title, subtitle, items } = esg.people;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <SectionHead title={title} subtitle={subtitle} className="px-6" />
      <div className="mt-16"><FeatureRows items={items} /></div>
    </section>
  );
}

/** 05 — governance grid. */
export function GovernanceGrid() {
  const { title, subtitle, items } = esg.governance;
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} subtitle={subtitle} align="left" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] bg-ink/10 md:grid-cols-2">
          {items.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05} className="bg-cream p-8">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{g.title}</h3>
              <p className="mt-3 text-lg text-ink/60">{g.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 06 — reports and policy downloads. */
export function Reports() {
  const { title, subtitle, featured, documents } = esg.reports;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} subtitle={subtitle} align="left" />

        <Reveal delay={0.1} className="mt-12 overflow-hidden rounded-[30px] bg-night text-cream">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-64">
              <Image src={featured.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-8 md:p-12">
              <Eyebrow tone="dark">{featured.eyebrow}</Eyebrow>
              <h3 className="mt-4 text-2xl font-semibold md:text-3xl">{featured.title}</h3>
              <p className="mt-4 text-lg text-cream/70">{featured.text}</p>
              <button className="mt-8 rounded-full bg-white px-7 py-3.5 text-lg font-semibold text-ink transition hover:bg-cream">
                {featured.cta} ↓
              </button>
            </div>
          </div>
        </Reveal>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {documents.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <li className="rounded-[20px] bg-sand p-6">
                <h4 className="text-lg font-semibold">{d.title}</h4>
                <p className="mt-2 text-sm text-ink/55">{d.meta}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
