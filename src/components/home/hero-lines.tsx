const LINES = [
  { offset: 0, seconds: 9, delay: 0 },
  { offset: 64, seconds: 12, delay: -4 },
  { offset: 128, seconds: 10, delay: -7 },
  { offset: 192, seconds: 14, delay: -2 },
  { offset: 256, seconds: 11, delay: -9 },
  { offset: 320, seconds: 13, delay: -5 },
] as const;

/** El mismo ir y venir del recorrido, repetido como fondo. */
const curve = (offset: number) =>
  `M 380 ${70 + offset} C 520 ${70 + offset} 520 ${190 + offset} 660 ${190 + offset} S 800 ${40 + offset} 940 ${40 + offset} S 1080 ${210 + offset} 1220 ${210 + offset} S 1360 ${90 + offset} 1500 ${90 + offset}`;

export function HeroLines() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-40 [mask-image:linear-gradient(to_right,transparent_30%,black_75%)] lg:opacity-100"
    >
      <defs>
        <linearGradient id="hero-linea" x1="0" x2="1">
          <stop offset="0" stopColor="var(--electric)" />
          <stop offset="1" stopColor="var(--brand)" />
        </linearGradient>
      </defs>
      {LINES.map(({ offset, seconds, delay }) => (
        <g key={offset} fill="none" strokeLinecap="round">
          <path d={curve(offset)} stroke="var(--border)" strokeWidth="1.5" />
          <path
            d={curve(offset)}
            pathLength={100}
            stroke="url(#hero-linea)"
            strokeWidth="2.5"
            strokeDasharray="7 93"
            className="pulso"
            style={{
              animationDuration: `${seconds}s`,
              animationDelay: `${delay}s`,
            }}
          />
        </g>
      ))}
    </svg>
  );
}
