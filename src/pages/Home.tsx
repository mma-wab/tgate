import { useEffect, useMemo } from 'react';
import { useI18n } from '../i18n';
import { useProxies } from '../contexts/ProxiesContext';
import { useTopProxies } from '../hooks/useTopProxies';
import { computeStats } from '../lib/directory';
import { featuredProxyToRecord } from '../lib/top-proxies';
import { usePageMeta } from '../hooks/usePageMeta';
import { Hero } from '../components/home/Hero';
import { FeaturedProxies } from '../components/home/FeaturedProxies';
import { HowPreview, FaqPreview } from '../components/home/HomeSections';
import { WinterStarDivider } from '../components/christmas/HolidayAccents';

export default function Home() {
  const { t } = useI18n();
  const { dataset, status } = useProxies();
  const { dataset: topDataset, status: topStatus } = useTopProxies();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.substring(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }
      }, 50);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const stats = useMemo(() => {
    if (dataset && dataset.proxies.length > 0) {
      return computeStats(dataset.proxies, dataset.lastUpdated);
    }
    if (topDataset && topDataset.proxies.length > 0) {
      const converted = topDataset.proxies.map(featuredProxyToRecord);
      return computeStats(converted, topDataset.updatedAt);
    }
    return computeStats([], null);
  }, [dataset, topDataset]);

  const loading =
    status === 'loading' &&
    (!dataset || dataset.proxies.length === 0) &&
    topStatus === 'loading' &&
    !topDataset;

  usePageMeta({
    title: t('meta.home.title'),
    description: t('meta.home.description'),
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'T-Gate',
      description: t('meta.home.description'),
      inLanguage: ['ar', 'en'],
      potentialAction: {
        '@type': 'SearchAction',
        target: `${typeof window !== 'undefined' ? window.location.origin : ''}/#proxies`,
        'query-input': 'required name=search_term_string',
      },
    },
  });

  return (
    <>
      <Hero stats={stats} loading={loading} topProxy={topDataset?.proxies[0] ?? null} />
      <WinterStarDivider className="py-1" />
      <FeaturedProxies />
      <WinterStarDivider className="py-1" />
      <HowPreview />
      <FaqPreview />
    </>
  );
}
