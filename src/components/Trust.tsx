"use client";

import { useState } from "react";
import { trust } from "@/content/trust";
import { Reveal } from "./ui";
import { Eyebrow } from "./blocks";

type Block = {
  text?: string;
  subheading?: string;
  list?: readonly string[];
};

function Blocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <div key={i}>
          {b.subheading && <h4 className="mb-2 text-lg font-semibold">{b.subheading}</h4>}
          {b.text && <p className="text-lg leading-relaxed text-ink/70">{b.text}</p>}
          {b.list && (
            <ul className="mt-2 space-y-1.5 text-lg text-ink/70">
              {b.list.map((l) => <li key={l} className="flex gap-3"><span className="text-brand">•</span>{l}</li>)}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

/** /trust-centre — the policy switcher and all three policy documents. */
export function TrustPolicies() {
  const [active, setActive] = useState<string>(trust.policies[0].id);

  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-5xl px-6">
        <Eyebrow>Policies</Eyebrow>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {trust.policies.map((p) => (
            <button key={p.id} onClick={() => setActive(p.id)} aria-pressed={active === p.id}
              className={`rounded-[24px] p-6 text-left transition ${
                active === p.id ? "bg-night text-white" : "bg-sand hover:bg-white"
              }`}>
              <span className="font-[family-name:var(--font-display)] text-2xl font-semibold">{p.index}</span>
              <span className="mt-3 block text-lg font-semibold leading-snug">{p.title}</span>
            </button>
          ))}
        </div>

        {active === "privacy" && (
          <Reveal className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">01 · General privacy notice</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">{trust.privacy.lede}</p>
            <div className="mt-12 space-y-12">
              {trust.privacy.sections.map((s) => (
                <article key={s.title} className="border-t border-ink/10 pt-8">
                  <Eyebrow>{s.eyebrow}</Eyebrow>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                  <div className="mt-5"><Blocks blocks={s.blocks} /></div>
                </article>
              ))}
            </div>
          </Reveal>
        )}

        {active === "cookies" && (
          <Reveal className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">02 · Cookie policy</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">{trust.cookies.lede}</p>
            <div className="mt-10 rounded-[24px] bg-sand p-8">
              <h3 className="text-2xl font-semibold tracking-tight">{trust.cookies.choices.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink/70">{trust.cookies.choices.text}</p>
              <button className="mt-6 rounded-full bg-night px-7 py-3.5 text-base font-semibold uppercase tracking-wide text-white transition hover:bg-brand">
                {trust.cookies.choices.cta}
              </button>
            </div>
            <div className="mt-12 space-y-12">
              {trust.cookies.sections.map((s) => (
                <article key={s.title} className="border-t border-ink/10 pt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">{s.index}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
                  <div className="mt-5"><Blocks blocks={s.blocks} /></div>
                </article>
              ))}
            </div>
          </Reveal>
        )}

        {active === "rights" && (
          <Reveal className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">03 · Data subject rights</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Your rights as a data subject</h3>
            <p className="mt-4 text-lg text-ink/70">{trust.rights.lede}</p>
            <ul className="mt-5 space-y-2 text-lg text-ink/70">
              {trust.rights.list.map((r) => <li key={r} className="flex gap-3"><span className="text-brand">✓</span>{r}</li>)}
            </ul>

            <article className="mt-12 border-t border-ink/10 pt-8">
              <h4 className="text-xl font-semibold">{trust.rights.complaints.title}</h4>
              <p className="mt-3 text-lg text-ink/70">{trust.rights.complaints.text}</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {trust.rights.complaints.authorities.map((a) => (
                  <li key={a} className="rounded-full bg-sand px-4 py-2 font-medium">{a}</li>
                ))}
              </ul>
            </article>

            <article className="mt-10 rounded-[24px] bg-sand p-8">
              <h4 className="text-xl font-semibold">{trust.rights.contact.title}</h4>
              <p className="mt-3 text-lg text-ink/70">{trust.rights.contact.text}</p>
              <a href={`mailto:${trust.rights.contact.email}`} className="mt-4 inline-block text-lg font-semibold text-brand-600 hover:text-brand">
                {trust.rights.contact.email}
              </a>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
