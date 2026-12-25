import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./ui";
import { StatIcon } from "./Icons";

const { hero, story, values, team, projects } = site.about;

/** Shorter hero than the homepage (about 60% of the screen) so the story shows sooner. */
export function AboutHero() {
  return (
    <section className="relative flex min-h-[60svh] items-end overflow-hidden bg-night text-cream">
      <Image src={hero.image} alt="" fill preload sizes="100vw" quality={80} className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-night/70 via-night/40 to-night/80" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-16 pt-36 text-center md:pb-24">
        <Reveal>
          <h1 className="h-display text-[clamp(2.25rem,6vw,4.5rem)]">{hero.title}</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium sm:text-lg md:mt-5 md:text-xl">{hero.subtitle}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
        <Reveal className="relative aspect-4/3 overflow-hidden rounded-3xl md:order-2">
          <Image src={story.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg font-semibold uppercase tracking-wide text-brand">{story.eyebrow}</p>
          <h2 className="h-display mt-3 text-[28px] leading-[36px] md:text-5xl">{story.title}</h2>
          <div className="mt-6 space-y-4 text-lg text-ink/70">
            {story.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal><h2 className="h-display text-center text-[28px] leading-[36px] md:text-5xl">{values.title}</h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1} className="h-full">
              <div className="h-full rounded-3xl bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                <StatIcon name={v.icon} />
                <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-ink/65">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

/** Placeholder avatars (initials) until real team photos are added. */
export function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="text-center">
          <h2 className="h-display text-[28px] leading-[36px] md:text-5xl">{team.title}</h2>
          <p className="mt-4 text-xl text-ink/60">{team.subtitle}</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} className="text-center">
              <div className="mx-auto grid aspect-square w-full max-w-56 place-items-center rounded-3xl bg-linear-to-br from-gold/15 to-gold/40 font-[family-name:var(--font-display)] text-5xl font-semibold text-brand-600">
                {initials(m.name)}
              </div>
              <h3 className="mt-4 text-lg font-semibold md:text-xl">{m.name}</h3>
              <p className="text-ink/60">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="flex flex-col items-start gap-4 text-left md:items-center md:text-center">
          <h2 className="h-display text-[28px] leading-[36px] md:text-[56px] md:leading-[67px]">{projects.title}</h2>
          <p className="max-w-[531px] text-[17px] leading-[26px] tracking-[-0.4px] text-ink/60 md:text-[20px] md:leading-[30px]">{projects.subtitle}</p>
        </Reveal>
        {/* Same card shell as the homepage feature rail: r24, clipped, no shadow. */}
        <div className="mx-auto mt-10 grid max-w-[1040px] gap-5 md:grid-cols-3">
          {projects.items.map((p, i) => (
            <Reveal key={p.place} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-clip rounded-[24px] bg-white pb-5">
                <div className="relative aspect-16/10 w-full shrink-0">
                  <Image src={p.image} alt={`Solar installation in ${p.place}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1 px-5 pt-4">
                  <h3 className="font-[family-name:var(--font-display)] text-[17px] leading-[24px] font-semibold tracking-[-0.4px] md:text-[19px] md:leading-[26px]">{p.place}</h3>
                  <p className="text-[14px] leading-[21px] tracking-[-0.2px] text-[#52525b] md:text-[15px] md:leading-[23px]">{p.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
