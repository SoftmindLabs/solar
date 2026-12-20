import Image from "next/image";
import { technology } from "@/content/technology";
import { Reveal } from "./ui";
import { PointGrid, Eyebrow } from "./blocks";

/** /technology section 00 — intro. */
export function TechIntro() {
  const { title, subtitle, image } = technology.intro;
  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-night text-cream">
      <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="object-cover opacity-45" />
      <div className="absolute inset-0 bg-linear-to-b from-night/80 via-night/50 to-night" />
      <div className="relative z-10 mx-auto w-full max-w-[1320px] pb-20 pt-36">
        <Reveal>
          <h1 className="h-display text-[clamp(2.25rem,6vw,3.5rem)]">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-cream/70 md:text-xl">{subtitle}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** The app showcase — used on /technology and /helios. */
export function AppShowcase({ dark = true }: { dark?: boolean }) {
  const { eyebrow, title, subtitle, items, image } = technology.app;
  return (
    <section className={`py-[60px] md:py-[90px] ${dark ? "bg-night text-cream" : "bg-cream"}`}>
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
          <h2 className="h-display mt-4 text-[26px] leading-[34px] md:text-5xl">
            {title.map((l) => <span key={l} className="block">{l}</span>)}
          </h2>
          <p className={`mt-5 max-w-2xl text-lg md:text-xl ${dark ? "text-cream/70" : "text-ink/60"}`}>{subtitle}</p>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal className="relative mx-auto aspect-9/16 w-full max-w-xs overflow-hidden rounded-[36px] ring-8 ring-white/10">
            <Image src={image} alt="" fill sizes="20rem" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-6">
              {items.map((it) => (
                <li key={it.title} className={`border-b pb-6 ${dark ? "border-white/10" : "border-ink/10"}`}>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-[32px]">{it.title}</h3>
                  <p className={`mt-2 text-lg ${dark ? "text-cream/65" : "text-ink/60"}`}>{it.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Sections 01–03 — one block per platform product. */
export function TechFeatures() {
  return (
    <>
      {technology.features.map((f, idx) => (
        <section key={f.eyebrow} className={idx % 2 ? "bg-sand py-[60px] md:py-[90px]" : "bg-cream py-[60px] md:py-[90px]"}>
          <div className="mx-auto max-w-[1320px]">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal className={`relative aspect-4/3 overflow-hidden rounded-[30px] ${idx % 2 ? "md:order-2" : ""}`}>
                <Image src={f.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal delay={0.1}>
                <Eyebrow>{f.eyebrow}</Eyebrow>
                <h2 className="h-display mt-4 text-[26px] leading-[34px] md:text-5xl">{f.title}</h2>
                <p className="mt-5 text-lg text-ink/65 md:text-xl">{f.text}</p>
              </Reveal>
            </div>
            <div className="mt-12">
              <PointGrid items={f.points} columns={f.points.length === 4 ? 4 : 3} tone={idx % 2 ? "card" : "light"} />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
