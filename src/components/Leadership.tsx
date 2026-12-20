import { leadership } from "@/content/leadership";
import { Reveal } from "./ui";

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

/** /leadership — board, executive team and regional heads. */
export function LeadershipGroups() {
  return (
    <>
      {leadership.groups.map((g, gi) => (
        <section key={g.title.join(" ")} className={gi % 2 ? "bg-sand py-[60px] md:py-[90px]" : "bg-cream py-[60px] md:py-[90px]"}>
          <div className="mx-auto max-w-[1320px]">
            <Reveal>
              <h2 className="h-display text-[28px] leading-[36px] md:text-[56px]">
                {g.title.map((l) => <span key={l} className="block">{l}</span>)}
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {g.members.map((m, i) => (
                <Reveal key={`${m.name}-${m.role}`} delay={i * 0.06}>
                  <article className="text-center">
                    <div className="mx-auto grid aspect-square w-full max-w-56 place-items-center rounded-3xl bg-linear-to-br from-gold/15 to-gold/40 font-[family-name:var(--font-display)] text-4xl font-semibold text-brand-600 md:text-5xl">
                      {initials(m.name)}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold md:text-xl">{m.name}</h3>
                    <p className="text-ink/60">{m.role}</p>
                    <a href="#" className="mt-2 inline-block text-sm font-semibold text-brand-600 hover:text-brand">LinkedIn</a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
