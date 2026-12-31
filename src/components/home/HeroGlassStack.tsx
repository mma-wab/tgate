import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import type { FeaturedProxyRecord } from '../../types/top-proxy';
import { GlobeIcon, ShieldIcon, TelegramPlaneIcon } from '../ui/SketchIcons';

interface HeroGlassStackProps {
  latencyMs: number | null;
  topProxy?: FeaturedProxyRecord | null;
  ctaHovered: boolean;
}

const NODE_SPRING = { type: 'spring' as const, stiffness: 280, damping: 24, mass: 0.75 };

/**
 * Connected 3-node minimal flow (Device -> T-Gate -> Telegram).
 *
 * Geometry guarantees exact alignment in both LTR and RTL:
 * - Column 1 is always `w-[72px]`, so the node center is strictly `36px` (`start-9`).
 * - The vertical dashed spine uses `inset-y-9` (exact center of the first and last
 *   72px rows) and `w-4` centered at `start-9` via logical positioning, so both the
 *   dashed line and travelling optical pulses share one identical axis.
 * - Hover/active scaling applies only to the circular medallion, keeping the
 *   vertical spine and text labels rock-solid with zero horizontal drift.
 */
export function HeroGlassStack({
  latencyMs,
  topProxy,
  ctaHovered,
}: HeroGlassStackProps) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const [flowHovered, setFlowHovered] = useState(false);
  const [activeNode, setActiveNode] = useState<0 | 1 | 2>(1);

  const isHighlighted = flowHovered || ctaHovered;
  const effectiveLatency = topProxy?.latencyMs ?? latencyMs;
  const pulseDuration = effectiveLatency
    ? Math.max(2.0, Math.min(3.2, effectiveLatency / 90))
    : 2.5;

  const nodes = [
    {
      id: 0 as const,
      title: t('home.hero.stack.layer1Title'),
      icon: TelegramPlaneIcon,
      variant: 'device' as const,
    },
    {
      id: 1 as const,
      title: t('home.hero.stack.layer2Title'),
      icon: ShieldIcon,
      variant: 'gate' as const,
    },
    {
      id: 2 as const,
      title: t('home.hero.stack.layer3Title'),
      icon: GlobeIcon,
      variant: 'server' as const,
    },
  ];

  return (
    <div
      role="group"
      aria-label={t('home.hero.signal')}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setFlowHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        setFlowHovered(false);
      }}
      className="relative flex w-full items-center justify-center py-2 select-none"
    >
      {/* Centered vertical flow wrapper */}
      <div className="relative mx-auto flex w-fit max-w-full flex-col gap-7 sm:gap-8">
        {/* Unified spine track (exact center of the 72px node column in both RTL & LTR) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-9 start-9 z-0 flex w-10 -translate-x-1/2 justify-center rtl:translate-x-1/2"
        >
          {/* Crisp dashed centerline — immune to SVG aspect-ratio distortion */}
          <span
            className="block h-full w-[1.5px] opacity-85"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, var(--line-strong) 0px, var(--line-strong) 5px, transparent 5px, transparent 11px)',
            }}
          />

          {/* Travelling optical pulses aligned strictly on the same vertical center */}
          {!reduceMotion ? (
            <>
              <motion.div
                className="pointer-events-none absolute inset-0 will-change-transform"
                initial={{ y: '0%', opacity: 0 }}
                animate={{
                  y: ['0%', '100%'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: pulseDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.14, 0.86, 1],
                }}
              >
                <span
                  className={cn(
                    'absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand transition-shadow duration-300',
                    ctaHovered
                      ? 'shadow-[0_0_14px_3px_color-mix(in_srgb,var(--brand)_85%,transparent)]'
                      : 'shadow-[0_0_10px_2px_color-mix(in_srgb,var(--brand)_65%,transparent)]',
                  )}
                />
              </motion.div>

              <motion.div
                className="pointer-events-none absolute inset-0 will-change-transform"
                initial={{ y: '0%', opacity: 0 }}
                animate={{
                  y: ['0%', '-100%'],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: pulseDuration * 1.18,
                  delay: pulseDuration * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.14, 0.86, 1],
                }}
              >
                <span
                  className={cn(
                    'absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-success transition-shadow duration-300',
                    ctaHovered
                      ? 'shadow-[0_0_12px_2.5px_color-mix(in_srgb,var(--success)_80%,transparent)]'
                      : 'shadow-[0_0_8px_1.5px_color-mix(in_srgb,var(--success)_60%,transparent)]',
                  )}
                />
              </motion.div>
            </>
          ) : null}
        </div>

        {nodes.map((node) => {
          const Icon = node.icon;
          const isGate = node.variant === 'gate';
          const isActive = activeNode === node.id;

          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveNode(node.id)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setActiveNode(node.id);
              }}
              onFocus={() => setActiveNode(node.id)}
              className="group relative z-10 grid grid-cols-[72px_minmax(0,1fr)] items-center gap-4 rounded-2xl pe-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:gap-5"
            >
              {/* Fixed 72px medallion slot — prevents any layout shift on hover/focus */}
              <span className="relative flex size-[72px] shrink-0 items-center justify-center">
                {/* Ambient glow anchored precisely behind the center gateway node */}
                {isGate ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute -inset-12 rounded-full blur-3xl transition-opacity duration-500 sm:-inset-14',
                      isHighlighted || isActive ? 'opacity-75' : 'opacity-45',
                    )}
                    style={{
                      background:
                        'radial-gradient(circle, color-mix(in srgb, var(--brand) 26%, transparent) 0%, color-mix(in srgb, var(--festive-gold) 12%, transparent) 44%, transparent 72%)',
                    }}
                  />
                ) : null}

                {/* Slowly orbiting dashed halo around the T-Gate hub */}
                {isGate ? (
                  <motion.svg
                    viewBox="0 0 80 80"
                    fill="none"
                    aria-hidden="true"
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={
                      reduceMotion
                        ? undefined
                        : { duration: 30, repeat: Infinity, ease: 'linear' }
                    }
                    className={cn(
                      'pointer-events-none absolute inset-0 size-full will-change-transform text-brand/55 transition-opacity duration-300',
                      isActive || ctaHovered ? 'opacity-95' : 'opacity-50',
                    )}
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeDasharray="4 6"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                ) : null}

                {/* Circular glass medallion (scales independently of text & spine) */}
                <motion.span
                  animate={
                    reduceMotion ? undefined : { scale: isActive ? 1.07 : 1 }
                  }
                  transition={reduceMotion ? { duration: 0 } : NODE_SPRING}
                  className={cn(
                    'relative flex items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200',
                    node.variant === 'device' &&
                      'size-14 border-brand/35 bg-brand text-white shadow-[0_10px_24px_-10px_rgba(34,159,216,0.55)]',
                    node.variant === 'gate' &&
                      'size-16 border-brand/55 bg-surface/95 text-brand shadow-[0_12px_28px_-12px_rgba(34,159,216,0.42)]',
                    node.variant === 'server' &&
                      'size-14 border-line-strong/85 bg-surface/95 text-success shadow-card',
                    isActive &&
                      node.variant === 'device' &&
                      'ring-4 ring-brand/20',
                    isActive &&
                      node.variant === 'gate' &&
                      'border-brand/80 ring-4 ring-brand/15',
                    isActive &&
                      node.variant === 'server' &&
                      'border-success/55 ring-4 ring-success/15',
                  )}
                >
                  <Icon className={isGate ? 'size-6' : 'size-5'} />
                </motion.span>
              </span>

              {/* Clean, grounded single-line title beside the circle */}
              <span
                className={cn(
                  'min-w-0 text-[14.5px] font-bold leading-snug transition-colors duration-200 sm:text-[15.5px]',
                  isActive ? 'text-ink' : 'text-ink-soft group-hover:text-ink',
                )}
              >
                {node.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
