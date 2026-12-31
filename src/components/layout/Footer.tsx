import { useState } from 'react';
import { useI18n } from '../../i18n';
import { siteConfig } from '../../config/site';
import { LogoMark } from '../ui/Logo';
import { Container } from '../ui/LayoutPrimitives';
import { GithubIcon } from '../ui/icons';
import { LegalModal, type LegalKind } from '../legal/LegalModal';
import { ArrowUpRightIcon, FacebookIcon, InstagramIcon } from '../ui/SketchIcons';
import { HollySprig } from '../christmas/HolidayAccents';

const linkClass =
  'inline-flex items-center gap-1 whitespace-nowrap py-1 text-[13px] text-ink-soft transition-colors hover:text-brand';

const stampBaseClass =
  'inline-flex size-9 items-center justify-center rounded-[54%_46%_52%_48%/47%_55%_45%_53%] border border-line-strong/80 bg-surface text-ink-soft shadow-card transition-[transform,border-color,background-color,color] duration-150 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export function Footer() {
  const { t } = useI18n();
  const [activeLegal, setActiveLegal] = useState<LegalKind | null>(null);
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="mt-10 border-t border-line/80 bg-surface-2/35">
        <Container className="pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
          {/* Upper row: Brand + navigation links */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <div className="flex items-center gap-2">
                <LogoMark className="size-6" />
                <span
                  dir="ltr"
                  className="text-[14.5px] font-bold tracking-tight text-ink"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  T-<span className="text-brand">Gate</span>
                </span>
              </div>
              <span className="hidden text-line-strong sm:inline" aria-hidden="true">·</span>
              <span className="hidden text-[12.5px] text-muted sm:inline">
                {t('footer.tagline')}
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

          <div className="my-5 h-px bg-line/75" aria-hidden="true" />

          {/* Lower row: Copyright & festive greeting + hand-drawn social stamp icons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-muted">
              <span>© {year} Mohammed Majid</span>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <HollySprig className="h-3.5 w-auto" />
                <span>{t('christmas.greeting')}</span>
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[12px] font-medium text-muted">{t('footer.follow')}</span>
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className={`${stampBaseClass} hover:border-brand/55 hover:bg-brand-soft hover:text-brand`}
              >
                <FacebookIcon className="size-[16px]" />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className={`${stampBaseClass} hover:border-[var(--festive-crimson)]/50 hover:bg-[var(--festive-crimson-soft)] hover:text-[var(--festive-crimson)]`}
              >
                <InstagramIcon className="size-[16px]" />
              </a>
            </div>
          </div>
        </Container>
      </footer>

      <LegalModal kind={activeLegal} onClose={() => setActiveLegal(null)} />
    </>
  );
}
