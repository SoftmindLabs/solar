"use client";

import Image from "next/image";
import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions";
import { site } from "@/content/site";
import { Reveal } from "./ui";

/**
 * Home section 14 — bottom CTA.
 * Reference: padding 90/60/114, photo bleeding right under a cream wash,
 * a 344x50 pill phone field with an inline dial-code, and a 179x60 night button.
 */
export function QuoteCta() {
  const { title, subtitle, button, image } = site.quote;
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, null);

  return (
    <section id="quote" className="relative overflow-hidden px-6 pt-[60px] md:pt-[90px] pb-[114px] md:px-[60px]">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#fbfaf7_0%,#fbfaf7_28%,rgba(251,250,247,0.78)_48%,rgba(251,250,247,0)_68%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-night" />

      <Reveal className="relative mx-auto flex min-h-[336px] max-w-[1320px] flex-col justify-between gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="h-display max-w-[471px] text-[28px] leading-[36px] md:text-[56px] md:leading-[60px]">
            {title[0]}<br />{title[1]}
          </h2>
          <p className="text-[20px] leading-[30px] tracking-[-0.4px] text-ink/60">{subtitle}</p>
        </div>

        <form action={action} className="flex flex-col items-start gap-8">
          <label htmlFor="phone" className="sr-only">Phone number</label>
          <div className="flex h-[50px] w-full max-w-[344px] items-center rounded-[9999px] border border-hair bg-cream px-4 shadow-[0_1px_3px_0_rgba(15,14,37,0.1),0_1px_2px_-1px_rgba(15,14,37,0.1)] focus-within:ring-2 focus-within:ring-brand">
            <span className="flex shrink-0 items-center gap-1.5 pr-2.5 text-[16px] font-medium">
              <span className="text-[13px] tracking-wide uppercase">gh</span> +233
            </span>
            <span className="h-5 w-px bg-hair" aria-hidden />
            <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Enter your phone"
              className="h-full min-w-0 flex-1 bg-transparent pl-3 text-[16px] outline-none placeholder:text-ink/40" />
          </div>
          <button disabled={pending} className="flex h-[60px] items-center justify-center rounded-[9999px] bg-night px-8 text-[16px] font-semibold text-white transition hover:bg-brand disabled:opacity-60">
            {pending ? "Sending…" : button}
          </button>
          {state && <p role="status" className={`text-lg ${state.ok ? "text-leaf" : "text-red-600"}`}>{state.message}</p>}
        </form>
      </Reveal>
    </section>
  );
}
