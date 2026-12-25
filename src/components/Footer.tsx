import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Icons";
import { CurrentYear } from "./ui";

async function Year() {
  // The cache boundary is required, not incidental: with cacheComponents on, an
  // uncached clock read here would force every page holding the footer to render
  // dynamically. CurrentYear then corrects this baked-in value in the browser.
  "use cache";
  return <CurrentYear fallback={new Date().getFullYear()} />;
}

/** "+233 53 747 0470" -> "tel:+233537470470". */
const tel = (n: string) => `tel:+${n.replace(/\D/g, "")}`;

/**
 * Home section 15 — footer.
 * Reference: night band, padding 90/0/0, a 1310-wide row (logo left, four
 * link columns right), a hairline, a copyright/region row, then a full-bleed
 * 412px illustration.
 */
export function Footer() {
  return (
    <footer className="relative flex flex-col items-center overflow-hidden bg-night pt-[60px] md:pt-[90px] text-cream">
      <div className="flex w-full max-w-[1310px] flex-col gap-[22px] px-6 md:px-0">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="w-[280px] shrink-0">
            <Logo variant="light" />
            <p className="mt-5 text-[16px] leading-6 tracking-[-0.32px] text-cream/60">
              {site.phones.map((n) => (
                <span key={n}>
                  <a href={tel(n)} className="transition hover:text-cream">{n}</a>
                  <br />
                </span>
              ))}
              <a href={`mailto:${site.email}`} className="transition hover:text-cream">{site.email}</a>
            </p>
          </div>

          <div className="flex flex-wrap gap-6 md:w-[822px] md:flex-nowrap">
            {site.footer.columns.map((c) => (
              <div key={c.title} className="flex w-[calc(50%-12px)] flex-col gap-6 md:w-[188px]">
                <p className="text-[14px] leading-[15.4px] font-semibold uppercase text-cream/60">{c.title}</p>
                <ul className="flex flex-col gap-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[18px] leading-[27.9px] tracking-[-0.36px] text-cream/70 transition hover:text-cream">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex w-[calc(50%-12px)] flex-col gap-6 md:w-[188px]">
              <p className="text-[14px] leading-[15.4px] font-semibold uppercase text-cream/60">Social</p>
              <div className="flex items-center gap-6">
                {site.footer.social.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                    className="text-cream/80 transition hover:text-cream">
                    <Social name={s.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <hr className="border-0 border-t border-white/10" />

        <div className="flex flex-col items-start gap-3 pb-6 text-[16px] md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-4 leading-6 tracking-[-0.32px] text-cream/60">
          <span>© <Year /> {site.brand}. All rights reserved</span>
          <span className="flex items-center gap-1.5">
                        <span className="font-medium">{site.footer.region}</span>
          </span>
        </div>
      </div>

      {/* Full-bleed sunrise illustration, matching the reference's 412px artwork band. */}
      <div aria-hidden className="relative h-[250px] w-full md:h-[412px]">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0f0e25_0%,#2a1f38_45%,#6b3a4a_78%,#b5695c_100%)]" />
        <div className="absolute bottom-[22%] left-1/2 h-28 w-28 -translate-x-1/2 rounded-full md:h-48 md:w-48 bg-[radial-gradient(circle,rgba(255,226,199,0.95)_0%,rgba(244,180,140,0.55)_55%,transparent_72%)]" />
        <svg className="absolute inset-x-0 bottom-0 w-full" viewBox="0 0 1440 220" preserveAspectRatio="none" fill="#140f1f">
          <path d="M0 150 L120 120 L260 160 L420 110 L560 150 L700 108 L860 148 L1010 112 L1180 152 L1320 120 L1440 148 V220 H0Z" />
        </svg>
      </div>
    </footer>
  );
}

const PATHS: Record<string, string> = {
  TikTok: "M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97a9.8 9.8 0 0 1-1.62-.93c-.01 2.92.01 5.84-.02 8.75a7.6 7.6 0 0 1-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21a7.7 7.7 0 0 1-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49a7.6 7.6 0 0 1 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z",
  LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.5 4.75 5.75V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3v5.8h-4V9Z",
  Facebook: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z",
  Instagram: "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 3.8a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 9.9a3.9 3.9 0 1 1 0-7.8 3.9 3.9 0 0 1 0 7.8Zm6.24-10.1a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z",
};

function Social({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={PATHS[name] ?? PATHS.Instagram} />
    </svg>
  );
}
