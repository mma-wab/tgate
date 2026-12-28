import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { formatNumber } from '../../lib/format';
import type { FeaturedProxyRecord } from '../../types/top-proxy';
import { GlobeIcon, ShieldIcon, TelegramPlaneIcon } from '../ui/SketchIcons';
import { SketchTreeAccent } from '../christmas/HolidayAccents';

interface HeroGlassStackProps {
  onlineCount: number;
  latencyMs: number | null;
  topProxy?: FeaturedProxyRecord | null;
  ctaHovered: boolean;
}

const TILT_SPRING = { stiffness: 160, damping: 24, mass: 0.9 };
const LAYER_SPRING = { type: 'spring' as const, stiffness: 220, damping: 26, mass: 0.8 };

export function HeroGlassStack({
  onlineCount,
  latencyMs,
  topProxy,
  ctaHovered,
}: HeroGlassStackProps) {
  const { t, lang, dir } = useI18n();
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stackHovered, setStackHovered] = useState(false);
  const [activeLayer, setActiveLayer] = useState<0 | 1 | 2>(1);

  const isRtl = dir === 'rtl';
  // Face the 3D stack gently toward the hero headline/CTA
  const baseRotateY = isRtl ? 12 : -12;
  const baseRotateX = 9;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);

  const rotateY = useTransform(smoothX, [-1, 1], [baseRotateY - 9, baseRotateY + 9]);
  const rotateX = useTransform(smoothY, [-1, 1], [baseRotateX + 7, baseRotateX - 7]);

  // Opposite-direction subtle shift on front/back layers for authentic parallax depth
  const frontShiftX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const backShiftX = useTransform(smoothX, [-1, 1], [5, -5]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setStackHovered(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !stageRef.current || e.pointerType === 'touch') return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    setStackHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const expanded = stackHovered || ctaHovered;
  const effectiveLatency = topProxy?.latencyMs ?? latencyMs;
  const pulseDuration = effectiveLatency
    ? Math.max(1.3, Math.min(2.8, effectiveLatency / 120))
    : 2.0;
  const activePulseDuration = ctaHovered ? pulseDuration * 0.65 : pulseDuration;

  const layers = [
    {
      id: 0 as const,
      title: t('home.hero.stack.layer1Title'),
      subtitle: t('home.hero.stack.layer1Sub'),
      meta: topProxy ? (
        <span dir="ltr" className="ltr-data block truncate">
          tg://proxy · {topProxy.port}
        </span>
      ) : (
        t('common.mtproto')
      ),
      icon: TelegramPlaneIcon,
      accent: 'brand' as const,
      baseY: expanded ? -10 : -3,
    },
    {
      id: 1 as const,
      title: t('home.hero.stack.layer2Title'),
      subtitle: t('home.hero.stack.layer2Sub'),
      meta:
        topProxy && effectiveLatency !== null ? (
          <span dir="ltr" className="ltr-data block truncate">
            {topProxy.server} · {Math.round(effectiveLatency)} ms
          </span>
        ) : onlineCount > 0 ? (
          <span className="block truncate">
            <span className="num font-semibold">{formatNumber(onlineCount, lang)}</span>{' '}
            {t('home.hero.panelOnline')}
          </span>
        ) : (
          t('home.hero.liveData')
        ),
      icon: ShieldIcon,
      accent: 'relay' as const,
      baseY: 0,
    },
    {
      id: 2 as const,
      title: t('home.hero.stack.layer3Title'),
      subtitle: t('home.hero.stack.layer3Sub'),
      meta:
        onlineCount > 0 ? (
          <span className="block truncate">
            <span className="num font-semibold">{formatNumber(onlineCount, lang)}</span>{' '}
            {t('home.hero.panelOnline')}
          </span>
        ) : (
          t('common.mtproto')
        ),
      icon: GlobeIcon,
      accent: 'network' as const,
      baseY: expanded ? 10 : 3,
    },
  ];

  return (
    <div
      ref={stageRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-full w-full items-center justify-center gap-2 px-1 select-none sm:gap-3 sm:px-0"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle ambient glow behind the middle relay plane */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-2 inset-y-4 rounded-full blur-3xl transition-opacity duration-500 sm:inset-x-4 sm:inset-y-8',
          expanded ? 'opacity-80' : 'opacity-45',
        )}
        style={{
          background:
            'radial-gradient(circle at 42% 42%, color-mix(in srgb, var(--brand) 22%, transparent) 0%, transparent 62%), radial-gradient(circle at 68% 68%, color-mix(in srgb, var(--festive-gold) 18%, transparent) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Soft grounded shadow beneath the whole 3D stack */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-8 bottom-1 h-5 rounded-full blur-xl transition-all duration-500 sm:inset-x-10 sm:bottom-2 sm:h-6',
          expanded ? 'scale-x-105 opacity-60' : 'opacity-40',
        )}
        style={{
          background:
            'radial-gradient(ellipse at center, color-mix(in srgb, var(--ink) 28%, transparent) 0%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* 3D Tilted Stack Stage — flex column guarantees zero card overlap at any viewport */}
      <motion.div
        style={{
          rotateX: reduceMotion ? baseRotateX : rotateX,
          rotateY: reduceMotion ? baseRotateY : rotateY,
          transformOrigin: 'center center',
        }}
        className="relative z-10 flex min-w-0 flex-1 max-w-[292px] flex-col gap-3.5 py-2 sm:gap-5"
      >
        {/* Vertical data conduit anchored strictly behind all three cards */}
        <div
          className="pointer-events-none absolute inset-y-8 left-1/2 z-0 w-px -translate-x-1/2 overflow-hidden sm:inset-y-9"
          style={{
            background:
              'linear-gradient(to bottom, color-mix(in srgb, var(--brand) 25%, transparent), color-mix(in srgb, var(--brand) 85%, transparent) 50%, color-mix(in srgb, var(--success) 75%, transparent))',
          }}
          aria-hidden="true"
        >
          {!reduceMotion ? (
            <>
              <motion.div
                className="h-full w-full"
                animate={{ y: ['-100%', '100%'] }}
                transition={{
                  duration: activePulseDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <span className="block h-10 w-full bg-gradient-to-b from-transparent via-brand to-transparent" />
              </motion.div>
              <motion.div
                className="absolute inset-0 h-full w-full"
                animate={{ y: ['100%', '-100%'] }}
                transition={{
                  duration: activePulseDuration * 1.15,
                  delay: activePulseDuration * 0.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <span className="absolute bottom-0 block h-10 w-full bg-gradient-to-t from-transparent via-success to-transparent" />
              </motion.div>
            </>
          ) : null}
        </div>

        {/* Crisp responsive signal beads scaled strictly to the conduit track height */}
        {!reduceMotion ? (
          <div
            className="pointer-events-none absolute inset-y-8 left-1/2 z-[5] w-2 -translate-x-1/2 overflow-hidden sm:inset-y-9"
            aria-hidden="true"
          >
            <motion.div
              className="relative h-full w-full"
              animate={{ y: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: activePulseDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_10px_var(--brand)]" />
            </motion.div>
            <motion.div
              className="absolute inset-0 h-full w-full"
              animate={{ y: ['0%', '-100%'], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: activePulseDuration * 1.15,
                delay: activePulseDuration * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-success shadow-[0_0_10px_var(--success)]" />
            </motion.div>
          </div>
        ) : null}

        {layers.map((layer) => {
          const Icon = layer.icon;
          const isActive = activeLayer === layer.id;
          const parallaxX =
            reduceMotion || layer.id === 1
              ? undefined
              : layer.id === 0
                ? frontShiftX
                : backShiftX;

          return (
            <motion.div
              key={layer.id}
              style={{
                x: parallaxX,
                zIndex: isActive ? 30 : 20 - layer.id,
              }}
              animate={{
                y: layer.baseY,
                scale: isActive ? 1.025 : 0.985,
              }}
              transition={reduceMotion ? { duration: 0 } : LAYER_SPRING}
              className="relative"
            >
              {/* Layered 3D glass slab backplate for tangible thickness */}
              <span
                className={cn(
                  'pointer-events-none absolute inset-0 rounded-2xl border transition-all duration-300',
                  isRtl ? '-translate-x-1.5 translate-y-1.5' : 'translate-x-1.5 translate-y-1.5',
                  layer.accent === 'relay'
                    ? 'border-brand/30 bg-brand/10 dark:bg-brand/15'
                    : layer.accent === 'brand'
                      ? 'border-line-strong/60 bg-surface-3/65 dark:bg-surface-3/50'
                      : 'border-line/70 bg-surface-3/55 dark:bg-surface-3/40',
                  isActive && 'border-brand/40',
                )}
                aria-hidden="true"
              />

              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveLayer(layer.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setActiveLayer(layer.id);
                }}
                onFocus={() => setActiveLayer(layer.id)}
                className={cn(
                  'relative flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-start backdrop-blur-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 sm:py-3',
                  layer.accent === 'relay'
                    ? 'border-brand/50 bg-surface/92 shadow-[0_14px_30px_-14px_rgba(34,159,216,0.32)] dark:bg-surface/88'
                    : layer.accent === 'brand'
                      ? 'border-line-strong/85 bg-surface/94 shadow-[0_12px_26px_-14px_rgba(16,24,32,0.2)] dark:bg-surface/90 dark:shadow-[0_16px_30px_-14px_rgba(0,0,0,0.55)]'
                      : 'dot-grid border-line-strong/65 bg-surface-2/92 shadow-[0_12px_24px_-14px_rgba(16,24,32,0.16)] dark:bg-surface-2/88 dark:shadow-[0_16px_28px_-14px_rgba(0,0,0,0.5)]',
                  isActive && 'border-brand/80 ring-1 ring-brand/25',
                )}
              >
                {/* Top specular glass rim highlight */}
                <span
                  className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/25"
                  aria-hidden="true"
                />

                {/* Icon tile */}
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 sm:size-10',
                    layer.accent === 'relay'
                      ? 'border-brand/35 bg-brand-soft text-brand'
                      : layer.accent === 'brand'
                        ? 'border-brand/30 bg-brand text-white'
                        : 'border-line-strong/70 bg-surface text-success',
                  )}
                >
                  <Icon className="size-[18px] sm:size-5" />
                </span>

                {/* Clean typographic hierarchy (unboxed metadata, tabular numerals) */}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold leading-snug text-ink sm:text-[13.5px]">
                    {layer.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] leading-snug text-muted sm:text-[11.5px]">
                    {layer.subtitle}
                  </span>
                  <span
                    className={cn(
                      'num mt-1 block truncate text-[11px] leading-snug',
                      layer.accent === 'relay'
                        ? 'font-semibold text-brand-ink'
                        : layer.accent === 'network'
                          ? 'font-medium text-success'
                          : 'text-ink-soft',
                    )}
                  >
                    {layer.meta}
                  </span>
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Hand-drawn evergreen Christmas tree standing clearly beside the 3D stack */}
      <SketchTreeAccent
        className={cn(
          'relative z-10 mb-1 w-[62px] shrink-0 self-end opacity-95 transition-transform duration-500 sm:mb-3 sm:w-[86px] lg:w-[94px]',
          isRtl ? '-rotate-2' : 'rotate-2',
          expanded && 'scale-[1.05]',
        )}
      />
    </div>
  );
}
