import { site } from "@/content/site";
import { Logo } from "./Icons";

async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-cream">
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16">
        <div className="grid gap-10 md:grid-cols-[2fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-cream/60">{site.phone}<br />{site.email}</p>
          </div>
          {site.footer.columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-cream/60">{c.title}</h3>
              <ul className="mt-5 space-y-4 text-lg text-cream/85">
                {c.links.map((l) => <li key={l}><a href="#" className="hover:text-white">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 py-8 text-cream/60">
          © <Year /> {site.brand}. All rights reserved
        </div>
      </div>

      {/* sunrise illustration, a nod to the reference's illustrated footer */}
      <div aria-hidden className="relative h-72">
        <div className="absolute inset-0 bg-gradient-to-b from-night via-[#5b2a3a] to-[#f97316]/70" />
        <div className="absolute bottom-[-6rem] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#fde68a] to-sun shadow-[0_0_120px_40px_rgba(249,115,22,0.5)]" />
        <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="#1a0f1f">
          <path d="M0 80 L240 60 L480 85 L720 55 L960 80 L1200 58 L1440 78 V120 H0Z" />
        </svg>
      </div>
    </footer>
  );
}
