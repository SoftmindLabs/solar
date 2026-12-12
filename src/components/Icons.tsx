const grad = (id: string) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FDE68A" />
      <stop offset="1" stopColor="#F97316" />
    </linearGradient>
  </defs>
);

export function StatIcon({ name }: { name: string }) {
  const id = `g-${name}`;
  const common = { width: 56, height: 56, viewBox: "0 0 24 24", fill: `url(#${id})`, "aria-hidden": true } as const;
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

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight ${className}`}>
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
        {grad("logo")}
        <circle cx="12" cy="12" r="5" fill="url(#logo)" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <rect key={a} x="11" y="0.5" width="2" height="4" rx="1" fill="url(#logo)" transform={`rotate(${a} 12 12)`} />
        ))}
      </svg>
      soolar
    </span>
  );
}
