import { site } from "@/content/site";
import { CountUp, Reveal } from "./ui";
import { StatIcon } from "./Icons";

export function Stats() {
  const { eyebrow, items } = site.stats;
  return (
    <section className="relative overflow-hidden bg-[#18181b] py-12 text-cream">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-sun/25 blur-3xl" />
      <p className="relative text-center text-lg font-semibold uppercase tracking-wide text-sun-100/80">{eyebrow}</p>
      <div className="relative mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-y-10 px-6 lg:grid-cols-4">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="flex justify-center border-white/10 lg:[&:not(:first-child)]:border-l">
            <div>
              <StatIcon name={s.icon} />
              <div className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight">
                <CountUp value={s.value} decimals={"decimals" in s ? s.decimals : 0} suffix={s.suffix} />
              </div>
              <div className="text-lg text-cream/60 md:text-xl">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
