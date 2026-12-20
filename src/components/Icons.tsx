import Image from "next/image";
import { site } from "@/content/site";

/* The reference uses glossy 3-D artwork for the stats icons.
   A light-to-deep green gradient with a specular top-left stop and a soft blue
   glow reproduces that read in CGE's green. */
const grad = (id: string) => (
  <defs>
    <linearGradient id={id} x1="0.1" y1="0" x2="0.85" y2="1">
      <stop offset="0" stopColor="#EAFBEC" />
      <stop offset="0.22" stopColor="#7AE889" />
      <stop offset="0.58" stopColor="#00A810" />
      <stop offset="1" stopColor="#065C10" />
    </linearGradient>
  </defs>
);

export function StatIcon({ name }: { name: string }) {
  const id = `g-${name}`;
  const common = {
    width: 72, height: 72, viewBox: "-2 -2 28 28", fill: `url(#${id})`, "aria-hidden": true,
    style: { filter: "drop-shadow(0 2px 5px rgba(0,168,16,0.55))" },
  } as const;
  switch (name) {
    case "sun":
      return (
        <svg {...common}>{grad(id)}
          <circle cx="12" cy="12" r="4.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="11" y="1.5" width="2" height="4" rx="1" transform={`rotate(${a} 12 12)`} />
          ))}
        </svg>
      );
    case "bolt":
      return <svg {...common}>{grad(id)}<path d="M13.5 2 4 13.5h6.5L9 22l10-12.5h-6.5z" /></svg>;
    case "leaf":
      return <svg {...common}>{grad(id)}<path d="M20 3C9 3 4 8.5 4 15c0 1.6.4 3 1 4.2C7 13 11 9.5 15 8c-3.4 2.2-6.4 5.7-8 11 1.2.6 2.6 1 4 1 6.5 0 9-6 9-17z" /></svg>;
    default:
      return <svg {...common}>{grad(id)}<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5zm-1.2 14L7 12.2l1.4-1.4 2.4 2.4 4.8-4.8L17 9.8z" /></svg>;
  }
}

/** Brand logo artwork (trimmed from public/logo2.png). Use variant="light" on dark backgrounds. */
export function Logo({ variant = "dark", className = "" }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src={variant === "light" ? "/logo-full-white.png" : "/logo-full.png"}
      alt={site.brand}
      width={754}
      height={283}
      className={`h-10 w-auto ${className}`}
    />
  );
}
