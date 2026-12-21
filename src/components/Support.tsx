"use client";

import { useActionState, useState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions";
import { support } from "@/content/support";
import { Reveal } from "./ui";
import { SectionHead } from "./blocks";

const field = "w-full rounded-2xl bg-cream px-5 py-3.5 text-lg outline-none ring-brand focus:ring-2";

/** /support — contact form. */
export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null);
  const f = support.form;

  return (
    <section id="contact" className="scroll-mt-24 bg-sand px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal><h2 className="h-display text-[26px] leading-[34px] md:text-5xl">{f.title}</h2></Reveal>
        <Reveal delay={0.1}>
          <form action={action} className="mt-10 grid gap-5 rounded-[30px] bg-white p-8 md:grid-cols-2 md:p-10">
            <label className="grid gap-2 md:col-span-1">
              <span className="font-medium">Full name</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-2">
              <span className="font-medium">Email</span>
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="grid gap-2">
              <span className="font-medium">Region</span>
              <select name="region" className={field} defaultValue={f.regions[0]}>
                {f.regions.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="font-medium">City or town</span>
              <input name="city" className={field} />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="font-medium">What&apos;s this about?</span>
              <select name="reason" className={field} defaultValue="">
                <option value="" disabled>Select a reason…</option>
                {f.reasons.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="font-medium">Phone</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+233 …" className={field} />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className="font-medium">How can we help?</span>
              <textarea name="message" required rows={5} className={field} />
            </label>
            <div className="md:col-span-2">
              <button disabled={pending} className="rounded-full bg-night px-8 py-4 text-lg font-semibold text-white transition hover:bg-brand disabled:opacity-60">
                {pending ? "Sending…" : f.submit}
              </button>
              {state && <p role="status" className={`mt-4 text-lg ${state.ok ? "text-leaf" : "text-red-600"}`}>{state.message}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/** /support — manuals, warranty and quality documents. */
export function SupportDocuments() {
  const { title, items, cta } = support.documents;
  return (
    <section className="bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <SectionHead title={title} align="left" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-[24px] bg-sand p-8">
                <h3 className="text-2xl font-semibold tracking-tight md:text-[28px]">{d.title}</h3>
                <p className="mt-3 text-lg text-ink/60">{d.text}</p>
                <a href="#" className="mt-auto pt-6 text-base font-semibold text-brand-600 hover:text-brand">{cta} →</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** /support — regional call centres. */
export function LocalTeams() {
  const { title, subtitle, labels, offices } = support.teams;
  return (
    <section className="bg-night px-6 py-[60px] md:py-[90px] md:px-[60px] text-cream">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <h2 className="h-display text-[26px] leading-[34px] md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-lg text-cream/70 md:text-xl">{subtitle}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {offices.map((o, i) => (
            <Reveal key={o.region} delay={i * 0.06} className="h-full min-w-0">
              <div className="h-full rounded-[24px] bg-white/5 p-7">
                <h3 className="text-xl font-semibold md:text-2xl">{o.region}</h3>
                <dl className="mt-5 space-y-3 text-lg">
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1"><dt className="text-cream/55">{labels.call}</dt><dd className="min-w-0 break-all"><a className="hover:text-brand-100" href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a></dd></div>
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1"><dt className="text-cream/55">{labels.whatsapp}</dt><dd className="min-w-0 break-all"><a className="hover:text-brand-100" href={`https://wa.me/${o.whatsapp.replace(/[^\d]/g, "")}`}>{o.whatsapp}</a></dd></div>
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1"><dt className="text-cream/55">{labels.email}</dt><dd className="min-w-0 break-all"><a className="hover:text-brand-100" href={`mailto:${o.email}`}>{o.email}</a></dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** /support — FAQ accordion. */
export function Faq() {
  const { title, subtitle, items, more } = support.faq;
  const [open, setOpen] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? items : items.slice(0, 6);

  return (
    <section id="faq" className="scroll-mt-24 bg-cream px-6 py-[60px] md:py-[90px] md:px-[60px]">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHead title={title} subtitle={subtitle} align="left" />
        <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {shown.map((q, i) => (
            <li key={q.q}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="text-xl font-semibold tracking-tight md:text-2xl">{q.q}</span>
                <span className={`shrink-0 text-2xl text-brand transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && <p className="pb-6 text-lg leading-relaxed text-ink/65">{q.a}</p>}
            </li>
          ))}
        </ul>
        {!showAll && items.length > 6 && (
          <button onClick={() => setShowAll(true)} className="mt-8 rounded-full bg-sand px-7 py-3.5 text-lg font-semibold transition hover:bg-white">
            {more}
          </button>
        )}
      </div>
    </section>
  );
}
