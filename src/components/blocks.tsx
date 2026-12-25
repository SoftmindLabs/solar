import Image from "next/image";
import Link from "next/link";
import { Reveal, Arrow } from "./ui";

/** Centred or left-aligned section heading. `title` may be an array to force line breaks. */
export function SectionHead({
  eyebrow, title, subtitle, align = "center", className = "",
}: {
  eyebrow?: string;
  title: string | readonly string[];
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const lines = typeof title === "string" ? [title] : title;
  return (
    <Reveal className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <p className="mb-4 text-lg font-semibold uppercase tracking-wide text-brand">{eyebrow}</p>}
      <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">
        {lines.map((l, i) => <span key={l} className="block">{l}{i < lines.length - 1 ? "" : ""}</span>)}
      </h2>
      {subtitle && <p className={`mt-5 text-xl text-ink/60 ${align === "center" ? "mx-auto" : ""}`}>{subtitle}</p>}
    </Reveal>
  );
}

/** Dark page header used on every inner page (ESG, Leadership, Support, Trust Centre). */
export function PageHero({
  eyebrow, title, subtitle, image, compact = false, align = "left",
}: {
  eyebrow?: string;
  title: string | readonly string[];
  subtitle?: string;
  image?: string;
  compact?: boolean;
  align?: "left" | "center";
}) {
  const lines = typeof title === "string" ? [title] : title;
  const centred = align === "center";
  // Gutters live on the section so the absolutely positioned image and scrim,
  // which are inset-0, still bleed to the edges.
  return (
    <section className={`relative flex overflow-hidden bg-night px-6 text-cream md:px-[60px] ${compact ? "min-h-[46svh] items-end" : "min-h-[62svh] items-end"}`}>
      {image && <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />}
      <div className="absolute inset-0 bg-linear-to-b from-night/85 via-night/55 to-night/90" />
      <div className={`relative z-10 mx-auto w-full max-w-[1320px] pb-16 pt-36 md:pb-24 ${centred ? "text-center" : ""}`}>
        <Reveal>
          {eyebrow && <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-100/80">{eyebrow}</p>}
          <h1 className="h-display text-[clamp(2.25rem,6vw,4.5rem)]">
            {lines.map((l) => <span key={l} className="block">{l}</span>)}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.15}>
            <p className={`mt-5 max-w-3xl text-lg text-cream/75 md:text-xl ${centred ? "mx-auto" : ""}`}>{subtitle}</p>
          </Reveal>
        )}
      </div>
      <div className={`absolute inset-x-0 bottom-6 z-10 mx-auto hidden max-w-[1320px] px-6 text-cream/70 md:block md:px-[60px] ${centred ? "text-center" : ""}`}>
        <span className="text-lg">Scroll to explore</span>
      </div>
    </section>
  );
}

export type Spec = { value: string; unit?: string; label: string };

/** Four-up specification row, as under the hero of the product page. */
export function SpecRow({ items, className = "", tone = "light" }: { items: readonly Spec[]; className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`grid grid-cols-2 gap-y-10 lg:grid-cols-4 ${className}`}>
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className={`px-6 text-center ${dark ? "border-white/10" : "border-ink/10"} lg:[&:not(:first-child)]:border-l`}>
          <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-[44px]">
            {s.value}
            {s.unit && <span className="ml-1.5 text-xl md:text-2xl">{s.unit}</span>}
          </p>
          <p className={`mt-2 text-lg ${dark ? "text-cream/60" : "text-ink/55"} md:text-xl`}>{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}

export type Point = { title: string; text: string };

/** Grid of titled points — the reference uses this shape for highlights, governance and support. */
export function PointGrid({
  items, columns = 3, tone = "light", numbered = false,
}: {
  items: readonly Point[];
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark" | "card";
  numbered?: boolean;
}) {
  const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className={`grid gap-6 ${cols}`}>
      {items.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08} className="h-full">
          <div className={`h-full rounded-[16px] p-10 ${
            tone === "dark" ? "bg-white/5 text-cream" : tone === "card" ? "bg-white shadow-[0_1px_2px_0_rgba(15,14,37,0.05)]" : "bg-sand"
          }`}>
            {numbered && <p className="mb-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>}
            <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-[30px]">{p.title}</h3>
            <p className={`mt-3 text-lg leading-relaxed ${tone === "dark" ? "text-cream/65" : "text-ink/60"}`}>{p.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export type FeatureRow = { title: string; text: string; image: string };

/** Alternating image / text rows — the product highlights and "people" layouts. */
export function FeatureRows({ items, tone = "light" }: { items: readonly FeatureRow[]; tone?: "light" | "dark" }) {
  return (
    <div className="space-y-16 md:space-y-24">
      {items.map((f, i) => (
        <div key={f.title} className="mx-auto grid max-w-[1320px] items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
          <Reveal className={`relative aspect-4/3 overflow-hidden rounded-[30px] ${i % 2 ? "md:order-2" : ""}`}>
            <Image src={f.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="h-display text-[22px] md:text-[38px]">{f.title}</h3>
            <p className={`mt-4 text-lg leading-relaxed md:text-xl ${tone === "dark" ? "text-cream/70" : "text-ink/65"}`}>{f.text}</p>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

/** Pill-shaped text link with the reference's arrow hover. */
export function ArrowLink({ href, children, tone = "dark", full = false }: { href: string; children: React.ReactNode; tone?: "dark" | "light" | "plain"; full?: boolean }) {
  const cls = {
    dark: "bg-night text-white hover:bg-brand",
    light: "bg-white text-ink hover:bg-cream",
    plain: "text-brand-600 hover:text-brand",
  }[tone];
  const pad = tone === "plain" ? "" : "rounded-full px-8 py-4";
  // The reference runs its primary buttons full width on phones.
  const box = full ? "flex w-full justify-center md:inline-flex md:w-auto" : "inline-flex";
  return (
    <Link href={href} className={`group ${box} items-center gap-2 text-lg font-semibold transition md:text-xl ${pad} ${cls}`}>
      {children} <Arrow />
    </Link>
  );
}

/** Small uppercase label used above proof blocks. */
export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${tone === "dark" ? "text-brand-100/70" : "text-brand"}`}>
      {children}
    </p>
  );
}
