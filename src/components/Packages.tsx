import Image from "next/image";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import { Reveal } from "./ui";
import { SectionHead, ArrowLink } from "./blocks";

const { tiers, warranty, powerLine, getLabel, runsLabel, cta, note, intro } = packages;

/** /packages — the six tiers as anchored cards. Each card's id is the deep-link
 *  target used elsewhere on the site, e.g. the homepage band links to #entry-tier.
 *  scroll-mt clears the fixed nav bar so an anchored card is not hidden under it. */
export function PackageTiers() {
  return (
    <section className="bg-cream px-6 py-[60px] md:px-[60px] md:py-[90px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={intro.title} subtitle={intro.subtitle} />

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.id} delay={Math.min(i * 0.06, 0.3)} className="h-full">
              <article id={t.id}
                className="flex h-full scroll-mt-28 flex-col overflow-clip rounded-[24px] bg-white">
                <div className="relative h-[190px] w-full shrink-0 md:h-[210px]">
                  <Image src={t.image} alt={`A ${t.home} running on the ${t.name}`} fill
                    sizes="(min-width:1024px) 424px, (min-width:768px) 50vw, 100vw"
                    className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-[26px] font-semibold leading-tight tracking-tight md:text-[30px]">
                  {t.name}
                </h3>
                <p className="mt-2 text-[16px] leading-[24px] text-ink/55">
                  <span className="font-semibold text-brand">24/7</span>{" "}
                  {powerLine} {t.home}
                </p>

                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">
                  {getLabel}
                </p>
                <dl className="mt-3 flex flex-col gap-2">
                  {t.specs.map((s) => (
                    <div key={s.label} className="flex items-baseline gap-2">
                      <dt className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight">
                        {s.value}
                        <span className="text-[16px]">{s.unit}</span>
                      </dt>
                      <dd className="text-[16px] text-ink/60">{s.label}</dd>
                    </div>
                  ))}
                </dl>

                <hr className="mt-6 border-ink/10" />

                <p className="mt-5 text-[15px] leading-[23px] text-ink/60">
                  <span className="font-semibold text-ink">{runsLabel}</span> {t.runs}
                </p>

                {/* Price block pinned to the bottom so cards line up across the row */}
                <div className="mt-auto pt-7">
                  <p className="font-[family-name:var(--font-display)] text-[30px] font-semibold tracking-tight md:text-[34px]">
                    {site.currency}
                    {t.price}
                  </p>
                  <p className="mt-1 text-[14px] text-ink/50">{warranty}</p>
                  <div className="mt-5">
                    {/* Carries the tier through to the contact form, which opens with
                        it already written into the message. */}
                    <ArrowLink href={`${cta.href}?package=${t.id}#contact`} full>{cta.label}</ArrowLink>
                  </div>
                </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-ink/45">{note}</p>
      </div>
    </section>
  );
}
