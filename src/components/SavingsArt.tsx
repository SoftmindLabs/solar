/**
 * Decorative props for the savings card (home section 03).
 * The reference floats a 136px coin off the card's top-left corner and a 195px
 * wallet, rotated -20°, past its right edge — both clipped by the card.
 */

const GOLD = (
  <>
    <radialGradient id="coinFace" cx="0.35" cy="0.3" r="0.85">
      <stop offset="0" stopColor="#FBE7A8" />
      <stop offset="0.45" stopColor="#EFC76A" />
      <stop offset="1" stopColor="#C9972F" />
    </radialGradient>
    <linearGradient id="coinEdge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#D9A93F" />
      <stop offset="1" stopColor="#9C6F1C" />
    </linearGradient>
  </>
);

/** One gold coin, drawn slightly edge-on so it reads as a 3-D disc. */
function Coin({ cx, cy, r, rot = 0, depth = 7 }: { cx: number; cy: number; r: number; rot?: number; depth?: number }) {
  const ry = r * 0.78;
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy + depth} rx={r} ry={ry} fill="url(#coinEdge)" />
      <ellipse cx={cx} cy={cy} rx={r} ry={ry} fill="url(#coinFace)" />
      <ellipse cx={cx} cy={cy} rx={r * 0.76} ry={ry * 0.76} fill="none" stroke="#B88A28" strokeWidth={r * 0.06} opacity="0.55" />
      <ellipse cx={cx - r * 0.26} cy={cy - ry * 0.3} rx={r * 0.3} ry={ry * 0.22}
        fill="#FFF6DA" opacity="0.6" transform={`rotate(-28 ${cx} ${cy})`} />
    </g>
  );
}

/** Coins tumbling past the card's top-left corner. */
export function Coins({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 136 136" width="136" height="136" aria-hidden className={`pointer-events-none select-none ${className}`}>
      <defs>
        {GOLD}
        <filter id="coinShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#06341f" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter="url(#coinShadow)">
        <Coin cx={28} cy={34} r={30} rot={-18} depth={6} />
        <Coin cx={88} cy={92} r={34} rot={14} depth={7} />
      </g>
    </svg>
  );
}

/** The wallet, with coins spilling out of it, that sits at the card's right edge. */
export function Wallet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 195 195" width="195" height="195" aria-hidden className={`pointer-events-none select-none ${className}`}>
      <defs>
        {GOLD}
        <linearGradient id="walletBody" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#1C3B4A" />
          <stop offset="0.45" stopColor="#13293A" />
          <stop offset="1" stopColor="#060F18" />
        </linearGradient>
        <linearGradient id="walletFlap" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#27516A" />
          <stop offset="1" stopColor="#0B1A26" />
        </linearGradient>
        <filter id="walletShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="7" stdDeviation="8" floodColor="#04291a" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* coins rising out of the wallet */}
      <g>
        <Coin cx={62} cy={46} r={23} rot={-14} depth={5} />
        <Coin cx={116} cy={30} r={19} rot={10} depth={4} />
        <Coin cx={148} cy={62} r={15} rot={-6} depth={4} />
      </g>

      <g filter="url(#walletShadow)">
        <rect x="26" y="74" width="146" height="96" rx="20" fill="url(#walletBody)" />
        <path d="M26 100h146v50a20 20 0 0 1-20 20H46a20 20 0 0 1-20-20z" fill="url(#walletFlap)" />
        <rect x="26" y="98" width="146" height="5" rx="2.5" fill="#040C14" opacity="0.85" />
        {/* rim light along the top edge so it separates from the green card */}
        <path d="M46 75h106a20 20 0 0 1 20 19" fill="none" stroke="#6E93A8" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
        <circle cx="150" cy="130" r="9" fill="#D9A93F" />
        <circle cx="150" cy="130" r="4.5" fill="#8E6617" />
      </g>
    </svg>
  );
}
