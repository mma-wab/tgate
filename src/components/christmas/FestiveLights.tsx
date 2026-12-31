/**
 * Delicate hand-drawn string-light garland anchored just beneath the header.
 * Keeps an ultra-slim footprint so it never interferes with content or touch targets.
 */
const BULBS = [
  { x: 64, y: 11.2, color: 'var(--festive-crimson)', delay: '0s', dur: '3.6s' },
  { x: 148, y: 12.6, color: 'var(--festive-gold)', delay: '0.9s', dur: '4.1s' },
  { x: 238, y: 6.4, color: 'var(--festive-pine)', delay: '1.7s', dur: '3.8s' },
  { x: 326, y: 12.4, color: 'var(--brand)', delay: '0.4s', dur: '4.4s' },
  { x: 422, y: 11.2, color: 'var(--festive-crimson)', delay: '2.1s', dur: '3.7s' },
  { x: 516, y: 6.1, color: 'var(--festive-gold)', delay: '1.2s', dur: '4.0s' },
  { x: 614, y: 12.5, color: 'var(--festive-pine)', delay: '0.6s', dur: '3.5s' },
  { x: 716, y: 10.6, color: 'var(--brand)', delay: '1.9s', dur: '4.2s' },
  { x: 816, y: 6.5, color: 'var(--festive-crimson)', delay: '0.2s', dur: '3.9s' },
  { x: 912, y: 12.3, color: 'var(--festive-gold)', delay: '1.4s', dur: '4.3s' },
  { x: 1008, y: 11.0, color: 'var(--festive-pine)', delay: '2.4s', dur: '3.6s' },
  { x: 1106, y: 6.4, color: 'var(--brand)', delay: '0.8s', dur: '4.0s' },
  { x: 1204, y: 12.6, color: 'var(--festive-crimson)', delay: '1.6s', dur: '3.8s' },
  { x: 1296, y: 11.4, color: 'var(--festive-gold)', delay: '0.5s', dur: '4.1s' },
  { x: 1384, y: 6.6, color: 'var(--festive-pine)', delay: '2.0s', dur: '3.7s' },
];

const SPRIGS = [106, 282, 468, 665, 864, 1056, 1250];

export function FestiveLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full h-[28px] overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        className="h-full w-full"
      >
        {/* Soft draped wire */}
        <path
          d="M-10 3 Q 115 21 240 4 Q 375 21 516 4 Q 665 21 816 4 Q 960 21 1106 4 Q 1245 21 1384 4 Q 1420 12 1455 5"
          stroke="var(--line-strong)"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Tiny subtle pine needle sprigs along the wire */}
        {SPRIGS.map((sx) => (
          <g key={sx} transform={`translate(${sx}, 11.5)`} stroke="var(--festive-pine)" opacity="0.48">
            <line x1="0" y1="0" x2="-6" y2="5" strokeWidth="1" strokeLinecap="round" />
            <line x1="0" y1="0" x2="6" y2="5" strokeWidth="1" strokeLinecap="round" />
            <line x1="0" y1="0" x2="0" y2="6.2" strokeWidth="1" strokeLinecap="round" />
          </g>
        ))}

        {/* Delicate glass bulbs */}
        {BULBS.map((b) => (
          <g key={b.x} style={{ color: b.color }}>
            {/* Brass cap */}
            <rect
              x={b.x - 1.5}
              y={b.y - 2}
              width="3"
              height="2.4"
              rx="0.6"
              fill="var(--ink-soft)"
              opacity="0.65"
            />
            {/* Soft zero-filter dark-mode bloom halo (GPU alpha only) */}
            <g className="hidden dark:inline" opacity="0.26">
              <circle
                cx={b.x}
                cy={b.y + 3.2}
                r="7.4"
                fill="currentColor"
                className="festive-bulb"
                style={{
                  animationDelay: b.delay,
                  animationDuration: b.dur,
                }}
              />
            </g>
            {/* Bulb body */}
            <ellipse
              cx={b.x}
              cy={b.y + 3.2}
              rx="2.6"
              ry="3.6"
              fill="currentColor"
              className="festive-bulb"
              style={{
                animationDelay: b.delay,
                animationDuration: b.dur,
              }}
            />
            {/* Tiny paper specular highlight */}
            <circle cx={b.x - 0.8} cy={b.y + 2.2} r="0.7" fill="#ffffff" opacity="0.7" />
          </g>
        ))}
      </svg>
    </div>
  );
}
