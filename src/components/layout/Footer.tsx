import { useState } from 'react';
import { useI18n } from '../../i18n';
import { siteConfig } from '../../config/site';
import { LogoMark } from '../ui/Logo';
import { Container } from '../ui/LayoutPrimitives';
import { GithubIcon } from '../ui/icons';
import { LegalModal, type LegalKind } from '../legal/LegalModal';
import { ArrowUpRightIcon } from '../ui/SketchIcons';
import { HollySprig } from '../christmas/HolidayAccents';

const linkClass =
  'inline-flex items-center gap-1 whitespace-nowrap py-1 text-[12.5px] text-muted transition-colors hover:text-ink';

export function Footer() {
  const { t } = useI18n();
  const [activeLegal, setActiveLegal] = useState<LegalKind | null>(null);
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="mt-8 border-t border-line">
        <Container className="pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <div className="flex items-center gap-2">
                <LogoMark className="size-6" />
                <span
                  dir="ltr"
                  className="text-[14px] font-bold tracking-tight text-ink"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  T-<span className="text-brand">Gate</span>
                </span>
              </div>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <span className="text-[12px] text-muted">© {year} Mohammed Majid</span>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
                <HollySprig className="h-3.5 w-auto" />
                <span>{t('christmas.greeting')}</span>
              </span>
            </div>

            <nav
              aria-label={t('footer.resources')}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <button
                type="button"
                onClick={() => setActiveLegal('privacy')}
                className={linkClass}
              >
                {t('footer.privacy')}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal('terms')}
                className={linkClass}
              >
                {t('footer.terms')}
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal('guidelines')}
                className={linkClass}
              >
                {t('footer.guidelines')}
              </button>
              {siteConfig.repoUrl ? (
                <a
                  href={siteConfig.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <GithubIcon className="size-3.5" />
                  {t('footer.repo')}
                </a>
              ) : null}
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {t('footer.telegram')}
                <ArrowUpRightIcon className="size-3" />
              </a>
            </nav>
          </div>
        </Container>
      </footer>

      <LegalModal kind={activeLegal} onClose={() => setActiveLegal(null)} />
    </>
  );
}
