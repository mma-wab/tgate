import { useI18n } from '../../i18n';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../lib/cn';
import { GlobeIcon, MoonIcon, SunIcon } from '../ui/SketchIcons';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { t, toggleLang, lang } = useI18n();
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t('lang.switchAria')}
      title={t('lang.switchAria')}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-[13px] font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink',
        className,
      )}
    >
      <GlobeIcon className="size-4 text-muted" />
      <span className={lang === 'ar' ? 'font-sans' : 'font-arabic'}>{t('lang.switch')}</span>
    </button>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('theme.toggleToLight') : t('theme.toggleToDark')}
      title={isDark ? t('theme.light') : t('theme.dark')}
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink',
        className,
      )}
    >
      {isDark ? <SunIcon className="size-[18px]" /> : <MoonIcon className="size-[18px]" />}
    </button>
  );
}
