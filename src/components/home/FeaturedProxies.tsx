import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n, type TranslationKey } from '../../i18n';
import { useCopy } from '../../hooks/useCopy';
import { useNow } from '../../hooks/useNow';
import { useTopProxies } from '../../hooks/useTopProxies';
import { useToast } from '../../contexts/ToastContext';
import type { FeaturedProxyRecord, FeaturedStatus } from '../../types/top-proxy';
import {
  countryLabel,
  formatDateTime,
  formatNumber,
  formatRelative,
} from '../../lib/format';
import { cn } from '../../lib/cn';
import { buildFeaturedTelegramLink, buildFeaturedTelegramTgLink } from '../../lib/top-proxies';
import { openTelegramLink } from '../../lib/open-telegram';
import { Button } from '../ui/Button';
import { Container, Section } from '../ui/LayoutPrimitives';
import { EmptyState, ErrorState, Skeleton } from '../ui/Feedback';
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  RefreshIcon,
  SearchIcon,
  TelegramPlaneIcon,
} from '../ui/SketchIcons';

const statusLabels: Record<FeaturedStatus, TranslationKey> = {
  online: 'home.featured.status.online',
  checking: 'home.featured.status.checking',
  offline: 'home.featured.status.offline',
  unknown: 'home.featured.status.unknown',
};

const statusTextTone: Record<FeaturedStatus, string> = {
  online: 'text-success',
  checking: 'text-warning',
  offline: 'text-danger',
  unknown: 'text-muted',
};

function ProxyRow({ proxy, index }: { proxy: FeaturedProxyRecord; index: number }) {
  const { t, lang } = useI18n();
  const copy = useCopy();
  const { push } = useToast();
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const link = buildFeaturedTelegramLink(proxy);
  const tgLink = buildFeaturedTelegramTgLink(proxy);
  const country = countryLabel(proxy.country, lang);
  const fast = proxy.latencyMs !== null && proxy.latencyMs < 200;
  const showStatusText = proxy.status !== 'online';

  const handleConnect = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const opened = await openTelegramLink(tgLink);
    if (!opened) push(t('home.handoff.toast'), 'info');
  };

  const handleCopy = async () => {
    const ok = await copy(link, t('home.featured.copyLinkDone'));
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    }
  };

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.18,
        delay: reduceMotion ? 0 : Math.min(index * 0.012, 0.1),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-3.5 py-3.5 transition-colors duration-150 hover:bg-surface-2/60 sm:flex-nowrap sm:px-5"
    >
      {/* Index + Server & quiet inline metadata */}
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <span className="num w-6 shrink-0 text-start font-mono text-xs font-medium text-muted">
          {String(proxy.rank).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex-1">
          <p
            dir="ltr"
            title={proxy.server}
            className="truncate text-start font-mono text-[13.5px] font-semibold text-ink"
          >
            {proxy.server}
          </p>
          {(country || showStatusText) ? (
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-muted">
              {country ? <span className="truncate">{country}</span> : null}
              {country && showStatusText ? (
                <span className="text-line-strong" aria-hidden="true">·</span>
              ) : null}
              {showStatusText ? (
                <span className={cn('font-medium', statusTextTone[proxy.status])}>
                  {t(statusLabels[proxy.status])}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>

      {/* Latency (unboxed tabular text) + Actions */}
      <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2.5 sm:w-auto sm:flex-nowrap sm:justify-end sm:gap-3">
        <span
          dir="ltr"
          title={t('home.featured.latency')}
          className={cn(
            'num min-w-[4rem] font-mono text-[13px] font-semibold sm:min-w-[4.5rem] sm:text-end',
            fast ? 'text-success' : 'text-muted',
          )}
        >
          {proxy.latencyMs === null
            ? '—'
            : `${formatNumber(Math.round(proxy.latencyMs), lang)} ms`}
        </span>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-none">
          <a
            href={tgLink}
            onClick={handleConnect}
            aria-label={`${t('home.featured.connect')} — ${proxy.server}`}
            title={t('home.featured.connectHint')}
            className="group inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[1rem_0.82rem_1.05rem_0.88rem/0.88rem_1.05rem_0.82rem_1rem] border border-brand-strong bg-brand px-4 text-[13px] font-bold text-white shadow-[0_6px_16px_-8px_color-mix(in_srgb,var(--brand)_55%,transparent)] transition-[background-color,transform,box-shadow] duration-150 hover:bg-brand-strong active:scale-[0.98] sm:h-9 sm:flex-none sm:px-4"
          >
            <TelegramPlaneIcon className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span>{t('home.featured.connect')}</span>
          </a>
          <button
            type="button"
            onClick={() => void handleCopy()}
            title={t('home.featured.copyLink')}
            aria-label={`${t('home.featured.copyLink')} — ${proxy.server}`}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-[background-color,color,transform] duration-150 hover:bg-surface-3 hover:text-ink active:scale-95 sm:size-9"
          >
            {copied ? (
              <CheckIcon className="size-4 text-success" />
            ) : (
              <CopyIcon className="size-4" />
            )}
          </button>
        </div>
      </div>
    </motion.li>
  );
}

function ProxyRowSkeleton() {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-4 sm:flex-nowrap sm:gap-4 sm:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Skeleton className="h-3.5 w-5 shrink-0 rounded" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3.5 w-36 max-w-full rounded sm:w-44" />
          <Skeleton className="h-3 w-20 rounded" />
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
        <Skeleton className="h-3.5 w-14 rounded" />
        <Skeleton className="h-10 w-28 rounded-xl sm:h-9 sm:w-24" />
      </div>
    </li>
  );
}

export function FeaturedProxies() {
  const { t, lang } = useI18n();
  const { push } = useToast();
  const now = useNow();
  const { dataset, status, refreshing, refresh, stale } = useTopProxies();
  const proxies = dataset?.proxies ?? [];
  const isReady = status === 'ready' && dataset !== null;

  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'fast'>('all');

  const filteredProxies = useMemo(() => {
    return proxies.filter((proxy) => {
      if (filterMode === 'fast' && (proxy.latencyMs === null || proxy.latencyMs >= 200)) return false;

      if (!query.trim()) return true;
      const q = query.toLowerCase().trim();
      const serverMatch = proxy.server.toLowerCase().includes(q);
      const countryMatch = proxy.country ? proxy.country.toLowerCase().includes(q) : false;
      const countryName = proxy.country ? countryLabel(proxy.country, lang).toLowerCase() : '';
      const countryNameMatch = countryName.includes(q);

      return serverMatch || countryMatch || countryNameMatch;
    });
  }, [proxies, query, filterMode, lang]);

  const lastUpdated = dataset?.updatedAt ?? null;
  const lastUpdatedLabel = useMemo(() => {
    if (lastUpdated) {
      return t('home.featured.lastUpdatedValue', {
        time: formatRelative(lastUpdated, lang, now),
      });
    }
    return status === 'loading' ? null : t('home.featured.neverUpdated');
  }, [lastUpdated, status, t, lang, now]);

  const fastCount = proxies.filter((p) => p.latencyMs !== null && p.latencyMs < 200).length;

  const handleRefresh = async () => {
    const result = await refresh();
    if (result === 'rate-limited') push(t('home.featured.refreshLimit'), 'info');
    else if (result === 'ok') push(t('home.featured.refreshDone'), 'success');
    else if (result === 'error') push(t('home.featured.error.title'), 'error');
  };

  return (
    <Section id="proxies" className="scroll-mt-24 pt-10 pb-10 sm:pt-12 sm:pb-12">
      <Container>
        {/* Clean section heading + unboxed freshness metadata */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-[1.45rem] font-bold leading-snug text-ink sm:text-[1.75rem]">
            {t('home.featured.title')}
          </h2>
          {lastUpdatedLabel ? (
            <p
              className="flex flex-wrap items-center gap-x-2 text-[12.5px] text-muted"
              title={lastUpdated ? formatDateTime(lastUpdated, lang) : undefined}
            >
              <span>{lastUpdatedLabel}</span>
              {isReady && proxies.length > 0 ? (
                <>
                  <span className="text-line-strong" aria-hidden="true">·</span>
                  <span className={cn('font-medium', stale ? 'text-warning' : 'text-success')}>
                    {t(stale ? 'home.featured.stale' : 'home.featured.fresh')}
                  </span>
                </>
              ) : null}
            </p>
          ) : null}
        </div>

        {/* Single unified toolbar: search + segmented filter + refresh */}
        {isReady && proxies.length > 0 ? (
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('directory.searchPlaceholder')}
                aria-label={t('directory.searchLabel')}
                className="h-10 w-full rounded-xl border border-line bg-surface ps-9 pe-10 text-[13px] text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('common.close')}
                  className="absolute end-1 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <CloseIcon className="size-4" />
                </button>
              ) : null}
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <div
                className="inline-flex min-w-0 flex-1 items-center rounded-xl bg-surface-2 p-1 sm:flex-none"
                role="group"
                aria-label={t('home.featured.title')}
              >
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  aria-pressed={filterMode === 'all'}
                  className={cn(
                    'h-9 flex-1 whitespace-nowrap rounded-lg px-2.5 text-[12px] font-medium transition-colors sm:h-8 sm:flex-none sm:px-3 sm:text-[12.5px]',
                    filterMode === 'all'
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  {t('directory.allStatuses')} ({formatNumber(proxies.length, lang)})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('fast')}
                  aria-pressed={filterMode === 'fast'}
                  className={cn(
                    'num h-9 flex-1 whitespace-nowrap rounded-lg px-2.5 text-[12px] font-medium transition-colors sm:h-8 sm:flex-none sm:px-3 sm:text-[12.5px]',
                    filterMode === 'fast'
                      ? 'bg-surface text-ink shadow-sm'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <span dir="ltr" className="inline-block">
                    &lt; 200 ms
                  </span>{' '}
                  ({formatNumber(fastCount, lang)})
                </button>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => void handleRefresh()}
                loading={refreshing}
                iconLeft={<RefreshIcon className="size-3.5" />}
                className="h-11 shrink-0 sm:h-10"
              >
                {refreshing ? t('home.featured.refreshing') : t('home.featured.refresh')}
              </Button>
            </div>
          </div>
        ) : null}

        <div className="mt-4">
          {status === 'loading' && dataset === null ? (
            <ul
              className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
              aria-hidden="true"
            >
              {Array.from({ length: 6 }, (_, index) => (
                <ProxyRowSkeleton key={index} />
              ))}
            </ul>
          ) : null}

          {status === 'error' ? (
            <ErrorState
              title={t('home.featured.error.title')}
              description={t('home.featured.error.body')}
              onRetry={() => void handleRefresh()}
            />
          ) : null}

          {isReady && filteredProxies.length === 0 ? (
            <EmptyState
              title={t('directory.noMatch.title')}
              description={t('directory.noMatch.body')}
              actions={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setFilterMode('all');
                  }}
                  iconLeft={<CloseIcon className="size-3.5" />}
                >
                  {t('directory.noMatch.clear')}
                </Button>
              }
            />
          ) : null}

          {isReady && filteredProxies.length > 0 ? (
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {filteredProxies.map((proxy, index) => (
                <ProxyRow key={proxy.id} proxy={proxy} index={index} />
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
