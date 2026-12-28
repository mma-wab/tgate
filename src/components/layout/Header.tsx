import { useCallback, useEffect, useState } from 'react';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Logo } from '../ui/Logo';
import { LanguageSwitcher, SnowToggle, ThemeToggle } from './Controls';
import { MobileMenu } from './MobileMenu';
import { Container } from '../ui/LayoutPrimitives';
import { NAV_ENTRIES } from './navigation';
import { MenuIcon } from '../ui/SketchIcons';
import { FestiveLights } from '../christmas/FestiveLights';

export function Header() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-page/90 pt-[env(safe-area-inset-top)] backdrop-blur-md transition-colors duration-200',
          scrolled ? 'border-line bg-page/95' : 'border-transparent',
        )}
      >
        <Container className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-6">
          <Logo onClick={closeMenu} />

          <nav aria-label={t('nav.main')} className="hidden items-center gap-7 md:flex">
            {NAV_ENTRIES.map((entry) => (
              <a
                key={entry.href}
                href={entry.href}
                className="whitespace-nowrap shrink-0 text-[14px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {t(entry.key)}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <LanguageSwitcher className="hidden min-[420px]:inline-flex" />
            <SnowToggle className="hidden min-[380px]:inline-flex" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('nav.openMenu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex size-10 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink md:hidden"
            >
              <MenuIcon className="size-5" />
            </button>
          </div>
        </Container>
        <FestiveLights />
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
