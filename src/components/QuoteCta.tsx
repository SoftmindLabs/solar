"use client";

import Image from "next/image";
import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions";
import { site } from "@/content/site";
import { Reveal } from "./ui";

export function QuoteCta() {
  const { title, subtitle, button, image } = site.quote;
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null);

  return (
    <section id="quote" className="relative overflow-hidden">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-night" />

      <Reveal className="relative mx-auto max-w-7xl px-6 pb-40 pt-24">
        <h2 className="h-display text-5xl md:text-[56px]">{title[0]}<br />{title[1]}</h2>
        <p className="mt-4 text-xl text-ink/60">{subtitle}</p>

        <form action={action} className="mt-10 max-w-sm">
          <label htmlFor="phone" className="sr-only">Phone number</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Enter your phone"
            className="w-full rounded-full bg-cream px-6 py-4 text-lg shadow-md outline-none ring-sun focus:ring-2" />
          <button disabled={pending} className="mt-8 rounded-full bg-night px-8 py-4 text-xl font-semibold text-white transition hover:bg-sun disabled:opacity-60">
            {pending ? "Sending…" : button}
          </button>
          {state && <p role="status" className={`mt-4 text-lg ${state.ok ? "text-leaf" : "text-red-600"}`}>{state.message}</p>}
        </form>
      </Reveal>
    </section>
  );
}
