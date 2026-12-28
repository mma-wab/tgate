import { cn } from '../../lib/cn';

/**
 * Hand-drawn Santa hat perched playfully on the corner of the T-Gate LogoMark.
 * Stroke weights and rounded joins match the existing pencil logo aesthetic.
 */
export function SantaHat({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
      focusable="false"
    >
      {/* Hat crown */}
      <path
        d="M5 17C5.4 10.6 10.1 5.4 16.6 5.2c3.2-.1 5.9 1.6 7.5 4.2 1.2 2 1.2 4.3.7 5.5-.2.5-.9.7-1.4.4-1.3-.8-2.2-2.2-3.4-3-1.4 1.6-2 3.1-2.1 4.7H5Z"
        fill="var(--festive-crimson)"
        stroke="var(--festive-crimson)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Subtle shading crease */}
      <path
        d="M14.2 8.4c1.8-.3 3.5.3 4.8 1.4"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Soft fluffy brim */}
      <path
        d="M3.2 17.6c0-1.6 1.3-2.6 2.8-2.6h11.6c1.5 0 2.7 1 2.7 2.6 0 1.4-1.1 2.4-2.5 2.4H5.7c-1.4 0-2.5-1-2.5-2.4Z"
        fill="var(--surface)"
        stroke="var(--line-strong)"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Pom-pom */}
      <circle
        cx="24.2"
        cy="16.4"
        r="2.6"
        fill="var(--surface)"
        stroke="var(--line-strong)"
        strokeWidth="1.1"
      />
    </svg>
  );
}

/**
 * Hand-drawn snow cap resting along the top corner of the Hero CTA button.
 */
export function CtaSnowCap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 18"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 10.5C8 4.2 17.5 1.8 29 2.4c9.5.5 16.4 4.2 26.2 4 10-.2 17.2-4.6 28.4-3.7 12.6 1 21.5 4.2 29.5 6.8 2.8.9 5.2 2.4 4.6 4.4-.5 1.6-2.4 2.1-4.1 1.4-6.3-2.5-11.2-2.6-16.4-.8-4 1.4-7.6 1.1-10.4-.6-5.2-3.2-10.4-3.1-16.6-.7-4.5 1.7-8.7 1.3-12.6-.7-4.8-2.4-10.2-2.5-16.2-.5-4.3 1.4-9.5 1.8-13.8-.5-4.6-2.5-8.9-1.9-13.7-.3-4.6 1.6-9.5 1.2-11.9-1.2-.8-.8-.8-2.2 0-3.5Z"
        fill="#f7fbfe"
        stroke="rgba(165, 194, 218, 0.55)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M14 6.2c6.5-1.6 13-1.7 19.5-.4M68 5.8c7.5-1.4 15-1 22 .8"
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}

/**
 * Quiet hand-drawn holly leaves and cranberry berries for subtle seasonal accents.
 */
export function HollySprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 20"
      fill="none"
      className={cn('pointer-events-none shrink-0 select-none', className)}
      aria-hidden="true"
      focusable="false"
    >
      {/* Left leaf */}
      <path
        d="M17.5 10.5C13.5 11.2 9.8 14.2 6.8 13.8c1.4-1.8 1.2-3.2-.6-4.6 2-.8 2.8-2.2 2.4-4 3.4 1.6 6.2 3.2 8.9 5.3Z"
        fill="var(--festive-pine-soft)"
        stroke="var(--festive-pine)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Right leaf */}
      <path
        d="M18.5 10.5c4 .7 7.7 3.7 10.7 3.3-1.4-1.8-1.2-3.2.6-4.6-2-.8-2.8-2.2-2.4-4-3.4 1.6-6.2 3.2-8.9 5.3Z"
        fill="var(--festive-pine-soft)"
        stroke="var(--festive-pine)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Berries */}
      <circle cx="18" cy="11.2" r="2.2" fill="var(--festive-crimson)" />
      <circle cx="15.8" cy="9.2" r="1.8" fill="var(--festive-crimson)" />
      <circle cx="20.2" cy="9.2" r="1.8" fill="var(--festive-crimson)" />
      {/* Tiny highlights */}
      <circle cx="17.4" cy="10.6" r="0.55" fill="#ffffff" opacity="0.7" />
      <circle cx="15.3" cy="8.7" r="0.45" fill="#ffffff" opacity="0.7" />
    </svg>
  );
}

/**
 * Refined hairline horizontal divider with a centered minimal 4-point winter star.
 */
export function WinterStarDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('mx-auto flex w-full max-w-5xl items-center gap-4 px-4 sm:px-6 lg:px-8', className)}
    >
      <span className="h-px flex-1 bg-line/80" />
      <svg viewBox="0 0 28 28" fill="none" className="size-4 shrink-0 text-[var(--festive-gold)]">
        <path
          d="M14 2c.6 6.4 3.6 9.4 10 10-6.4.6-9.4 3.6-10 10-.6-6.4-3.6-9.4-10-10 6.4-.6 9.4-3.6 10-10Z"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="12" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-line/80" />
    </div>
  );
}

/**
 * Quiet hand-drawn evergreen pine tree sketch to frame the Hero 3D stack gently.
 */
export function SketchTreeAccent({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 84 116"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
      focusable="false"
    >
      {/* Top star */}
      <path
        d="M42 6c.4 3.6 2.2 5.4 5.8 5.8-3.6.4-5.4 2.2-5.8 5.8-.4-3.6-2.2-5.4-5.8-5.8 3.6-.4 5.4-2.2 5.8-5.8Z"
        fill="var(--festive-gold)"
        fillOpacity="0.85"
      />
      {/* Pine tiers */}
      <path
        d="M42 20L24 44c5 2.5 11.5 3.6 18 3.6S55 46.5 60 44L42 20Z"
        fill="var(--festive-pine-soft)"
        stroke="var(--festive-pine)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M42 38L18 68c6.8 3.2 15.2 4.6 24 4.6S59.2 71.2 66 68L42 38Z"
        fill="var(--festive-pine-soft)"
        stroke="var(--festive-pine)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M42 58L12 94c8.5 3.6 19 5.2 30 5.2S63.5 97.6 72 94L42 58Z"
        fill="var(--festive-pine-soft)"
        stroke="var(--festive-pine)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Trunk */}
      <path
        d="M37 99.5V110h10v-10.5"
        stroke="var(--line-strong)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tiny tasteful ornaments */}
      <circle cx="38" cy="39" r="2.1" fill="var(--festive-crimson)" opacity="0.85" />
      <circle cx="48" cy="59" r="2.3" fill="var(--festive-gold)" opacity="0.9" />
      <circle cx="32" cy="63" r="2" fill="var(--brand)" opacity="0.8" />
      <circle cx="41" cy="82" r="2.4" fill="var(--festive-crimson)" opacity="0.85" />
      <circle cx="56" cy="86" r="2" fill="var(--festive-gold)" opacity="0.85" />
      <circle cx="27" cy="87" r="1.9" fill="var(--brand)" opacity="0.75" />
    </svg>
  );
}
