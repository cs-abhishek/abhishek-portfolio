export function MapCard() {
  return (
    <div className="bento-card bento-card-interactive relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-5">
      {/* Monochrome editorial road/grid map */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="360" height="220" fill="#F4F4F1" />
        {/* Soft parkland / university campus patches */}
        <path d="M22 24 L98 18 L112 72 L30 84 Z" fill="#EAEAE5" />
        <path d="M238 118 L334 106 L342 184 L250 198 Z" fill="#EAEAE5" />
        <circle cx="176" cy="108" r="24" fill="#EFEFEA" />

        {/* Arterial roads */}
        <g fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
          <path d="M-10 156 Q 110 120, 180 108 T 375 74" />
          <path d="M128 -10 Q 158 70, 176 108 T 222 230" />
          <path d="M-10 68 L 370 142" />
        </g>

        {/* Secondary street grid */}
        <g fill="none" stroke="#E5E5DF" strokeWidth="1.5">
          <path d="M40 -10 L76 230" />
          <path d="M92 -10 L132 230" />
          <path d="M252 -10 L214 230" />
          <path d="M308 -10 L276 230" />
          <path d="M-10 38 L370 46" />
          <path d="M-10 112 L370 106" />
          <path d="M-10 186 L370 176" />
        </g>

        {/* Yamuna / expressway subtle contour */}
        <path
          d="M-10 210 Q 75 182, 130 196 T 370 162"
          fill="none"
          stroke="#DADAD3"
          strokeWidth="2.5"
          strokeDasharray="4 4"
        />

        {/* Subtle editorial map labels */}
        <text
          x="36"
          y="58"
          fontSize="8"
          fontFamily="monospace"
          fill="#9A9AA0"
          letterSpacing="1.2"
        >
          KNOWLEDGE PARK
        </text>
        <text
          x="236"
          y="156"
          fontSize="8"
          fontFamily="monospace"
          fill="#9A9AA0"
          letterSpacing="1.2"
        >
          EXPRESSWAY
        </text>

        {/* Location pin */}
        <g transform="translate(176, 108)">
          <circle r="18" fill="#F26419" fillOpacity="0.14" />
          <circle r="9" fill="#F26419" fillOpacity="0.24" />
          <circle r="5" fill="#F26419" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      </svg>

      {/* Top micro pill */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-[#E5E5E0] bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#71717A] backdrop-blur-sm">
          Base
        </span>
        <span className="rounded-full border border-[#E5E5E0] bg-white/90 px-2.5 py-1 font-mono text-[10px] text-[#71717A] tabular-nums backdrop-blur-sm">
          28.47° N, 77.50° E
        </span>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 mt-14 inline-flex w-fit flex-col rounded-2xl border border-[#E5E5E0] bg-white/92 px-3.5 py-2 backdrop-blur-sm">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
          Greater Noida
        </span>
        <span className="text-[11px] text-[#71717A]">Uttar Pradesh, India</span>
      </div>
    </div>
  );
}
