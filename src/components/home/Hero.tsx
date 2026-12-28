import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { useI18n } from '../../i18n';
import type { DirectoryStats } from '../../types/proxy';
import type { FeaturedProxyRecord } from '../../types/top-proxy';
import { buildFeaturedTelegramLink, buildFeaturedTelegramTgLink } from '../../lib/top-proxies';
import { openTelegramLink } from '../../lib/open-telegram';
import { formatLatency, formatNumber, formatRelative } from '../../lib/format';
import { Container } from '../ui/LayoutPrimitives';
import { useCopy } from '../../hooks/useCopy';
import { useNow } from '../../hooks/useNow';
import { Skeleton } from '../ui/Feedback';
import { SquiggleUnderline } from '../ui/Doodles';
import { CheckIcon, CopyIcon, TelegramPlaneIcon } from '../ui/SketchIcons';
import { CtaSnowCap, HollySprig } from '../christmas/HolidayAccents';
import { HeroGlassStack } from './HeroGlassStack';

/**
 * Hero: calm hierarchy, unboxed live status, one unmistakable action,
 * and a single tidy metadata row beneath it.
 */
export function Hero({
  stats,
  loading,
  topProxy,
}: {
  stats: DirectoryStats;
  loading: boolean;
  topProxy?: FeaturedProxyRecord | null;
}) {
  const { t, lang } = useI18n();
  const copy = useCopy();
  const now = useNow();
  const reduceMotion = useReducedMotion();
  const [copiedFastest, setCopiedFastest] = useState(false);
  const [handoffFailed, setHandoffFailed] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  const link = topProxy ? buildFeaturedTelegramLink(topProxy) : '';
  const tgLink = topProxy ? buildFeaturedTelegramTgLink(topProxy) : '';

  const handleConnect = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!topProxy) return;
    e.preventDefault();
    setHandoffFailed(false);

    const opened = await openTelegramLink(tgLink);
    if (!opened) setHandoffFailed(true);
  };

  const handleCopy = async () => {
    if (!link) return;
    const ok = await copy(link, t('home.featured.copyLinkDone'));
    if (ok) {
      setCopiedFastest(true);
      window.setTimeout(() => setCopiedFastest(false), 2000);
    }
  };

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
      };

  const online = stats.online;
  const latency = stats.averageLatencyMs;
  const lastChecked = topProxy?.verifiedAt
    ? formatRelative(topProxy.verifiedAt, lang, now)
    : null;

  return (
    <section id="top" className="festive-hero-glow relative scroll-mt-20">
      <Container className="grid gap-9 pt-10 pb-10 sm:gap-10 sm:pt-16 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-10">
        <motion.div {...motionProps} className="min-w-0">
          {/* Unboxed live status line */}
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-muted">
            {online > 0 ? (
              <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            ) : null}
            {loading ? (
              <span>{t('common.loading')}</span>
            ) : online > 0 ? (
              <span>
                <strong className="num font-semibold text-ink">
                  {formatNumber(online, lang)}
                </strong>{' '}
                {t('home.hero.panelOnline')}
                {latency !== null ? (
                  <>
                    <span className="mx-1.5 text-line-strong" aria-hidden="true">·</span>
                    <span className="num font-mono text-ink-soft">{formatLatency(latency, lang)}</span>
                  </>
                ) : null}
              </span>
            ) : (
              <span>{t('home.hero.liveData')}</span>
            )}
          </p>

          <h1 className="mt-4 max-w-xl text-[clamp(1.8rem,7vw,2.95rem)] leading-[1.18] font-extrabold tracking-tight text-ink">
            {t('home.hero.title')}
          </h1>
          <div className="mt-1.5 flex items-center gap-2">
            <SquiggleUnderline className="h-2.5 w-28 text-brand sm:w-44" />
            <HollySprig className="h-4 w-auto opacity-90 sm:h-[18px]" />
          </div>

          <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-muted sm:mt-5 sm:text-[16px]">
            {t('home.hero.subtitle')}
          </p>

          {/* Primary focal action + single aligned info row */}
          <div className="mt-7 w-full sm:mt-8 sm:max-w-md">
            {topProxy ? (
              <>
                <div className="relative">
                  <CtaSnowCap className="absolute -top-2 end-4 z-10 w-24 opacity-95 sm:w-28" />
                  <a
                    href={tgLink}
                    onClick={handleConnect}
                    onMouseEnter={() => setCtaHovered(true)}
                    onMouseLeave={() => setCtaHovered(false)}
                    onFocus={() => setCtaHovered(true)}
                    onBlur={() => setCtaHovered(false)}
                    aria-label={`${t('home.featured.connect')} — ${topProxy.server}`}
                    className="hero-sketch-cta group flex h-14 w-full items-center justify-center gap-2.5 bg-brand px-6 text-white transition-colors duration-150 hover:bg-brand-strong active:translate-y-px sm:h-15"
                  >
                    <TelegramPlaneIcon className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="text-[16px] font-bold sm:text-[17px]">
                      {t('home.featured.connect')}
                    </span>
                  </a>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-muted">
                    <span dir="ltr" className="ltr-data truncate text-ink-soft">
                      {topProxy.server}:{topProxy.port}
                    </span>
                    {topProxy.latencyMs !== null ? (
                      <>
                        <span className="text-line-strong" aria-hidden="true">·</span>
                        <span dir="ltr" className="num font-mono font-medium text-success">
                          {Math.round(topProxy.latencyMs)} ms
                        </span>
                      </>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink sm:h-8"
                    title={t('home.featured.copyLink')}
                    aria-label={`${t('home.featured.copyLink')} — ${topProxy.server}`}
                  >
                    {copiedFastest ? (
                      <CheckIcon className="size-3.5 text-success" />
                    ) : (
                      <CopyIcon className="size-3.5" />
                    )}
                    <span className="whitespace-nowrap">
                      {copiedFastest ? t('common.copied') : t('home.featured.copyLink')}
                    </span>
                  </button>
                </div>

                {lastChecked ? (
                  <p className="mt-1.5 text-[12px] text-muted">
                    {t('home.featured.lastVerified')}: {lastChecked}
                  </p>
                ) : null}

                {handoffFailed ? (
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {t('home.handoff.failed')}{' '}
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand underline decoration-1 underline-offset-2 hover:text-brand-strong"
                    >
                      {t('home.handoff.fallback')}
                    </a>
                  </p>
                ) : null}
              </>
            ) : loading ? (
              <Skeleton className="h-14 w-full rounded-2xl sm:h-15" />
            ) : (
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-sm font-semibold text-ink">{t('home.hero.emptyTitle')}</p>
                <a
                  href="#proxies"
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:text-brand-strong"
                >
                  {t('home.hero.browseCta')}
                </a>
              </div>
            )}
          </div>
        </motion.div>

        {/* Interactive Layered 3D Glass Stack — visible across all devices */}
        <div className="relative mx-auto flex min-h-[280px] w-full max-w-[380px] items-center justify-center sm:min-h-[340px] sm:max-w-[420px] lg:min-h-[360px] lg:max-w-none">
          <HeroGlassStack
            onlineCount={online}
            latencyMs={topProxy?.latencyMs ?? latency}
            topProxy={topProxy}
            ctaHovered={ctaHovered}
          />
        </div>
      </Container>
    </section>
  );
}
