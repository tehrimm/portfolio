export function RedStringOfFate() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
      viewBox="0 0 1200 420"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <filter id="redGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Background subtle echo thread */}
      <path
        d="M -20 310 C 200 120, 420 390, 620 200 S 980 60, 1220 260"
        stroke="#ff2a4b"
        strokeOpacity="0.18"
        strokeWidth="6"
      />
      {/* Primary animated flowing crimson string */}
      <path
        d="M -20 310 C 200 120, 420 390, 620 200 S 980 60, 1220 260"
        stroke="#ff2a4b"
        strokeWidth="2.2"
        strokeLinecap="round"
        filter="url(#redGlow)"
        className="animate-thread-flow"
        strokeDasharray="16 10"
      />
      {/* Knot nodes */}
      <circle cx="290" cy="242" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="620" cy="200" r="5" fill="#ff2a4b" filter="url(#redGlow)" />
      <circle cx="945" cy="138" r="4" fill="#ff2a4b" filter="url(#redGlow)" />
    </svg>
  );
}
