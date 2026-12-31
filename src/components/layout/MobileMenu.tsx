import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { Logo } from '../ui/Logo';
import { LanguageSwitcher, SnowToggle, ThemeToggle } from './Controls';
import { NAV_ENTRIES } from './navigation';
import { ArrowUpRightIcon, CloseIcon } from '../ui/SketchIcons';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const prevOverflowRef = useRef<string | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (prevOverflowRef.current === null) {
      prevOverflowRef.current = document.body.style.overflow;
    }
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (prevOverflowRef.current !== null) {
        document.body.style.overflow = prevOverflowRef.current;
        prevOverflowRef.current = null;
      }
    };
  }, []);

  const handleExitComplete = () => {
    if (prevOverflowRef.current !== null) {
      document.body.style.overflow = prevOverflowRef.current;
      prevOverflowRef.current = null;
    }
    prevFocusRef.current?.focus({ preventScroll: true });
    prevFocusRef.current = null;
  };

  return createPortal(
    <AnimatePresence onExitComplete={handleExitComplete}>
      {open ? (
        <motion.div
          key="mobile-menu-panel"
          className="fixed inset-0 z-[70] flex flex-col bg-page will-change-transform md:hidden"
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0, pointerEvents: 'none' } : { opacity: 0, y: -8, pointerEvents: 'none' }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.mobile')}
          id="mobile-navigation"
          ref={panelRef}
        >
          <div className="shrink-0 border-b border-line pt-[env(safe-area-inset-top)]">
            <div className="flex h-14 items-center justify-between px-4 sm:h-16 sm:px-5">
              <Logo onClick={onClose} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t('nav.closeMenu')}
                className="inline-flex size-10 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink active:scale-95"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] [touch-action:pan-y] sm:px-5">
            <nav aria-label={t('nav.mobile')} className="flex flex-col divide-y divide-line">
              {NAV_ENTRIES.map((entry) => (
                <a
                  key={entry.href}
                  href={entry.href}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-3 py-4 text-[17px] font-semibold text-ink transition-colors hover:text-brand active:text-brand"
                >
                  <span>{t(entry.key)}</span>
                  <ArrowUpRightIcon className="size-4 text-muted transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </a>
              ))}
            </nav>

            <div className="mt-6 flex items-center gap-2 border-t border-line pt-6">
              <LanguageSwitcher className="flex-1 justify-center border border-line bg-surface" />
              <SnowToggle className="border border-line bg-surface" />
              <ThemeToggle className="border border-line bg-surface" />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
