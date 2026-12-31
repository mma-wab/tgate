import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { legalContent } from '../../i18n/content';
import { CloseIcon, ShieldIcon } from '../ui/SketchIcons';

export type LegalKind = 'privacy' | 'terms' | 'guidelines';

export function LegalModal({
  kind,
  onClose,
}: {
  kind: LegalKind | null;
  onClose: () => void;
}) {
  const { t, lang } = useI18n();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const prevOverflowRef = useRef<string | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const [displayKind, setDisplayKind] = useState<LegalKind>('privacy');

  useEffect(() => {
    if (kind) setDisplayKind(kind);
  }, [kind]);

  useEffect(() => {
    if (!kind) return undefined;
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (prevOverflowRef.current === null) {
      prevOverflowRef.current = document.body.style.overflow;
    }
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [kind, onClose]);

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

  const activeKind = kind ?? displayKind;
  const sections = legalContent[activeKind][lang];
  const titleKey =
    activeKind === 'privacy'
      ? 'legal.privacy.title'
      : activeKind === 'terms'
        ? 'legal.terms.title'
        : 'legal.guidelines.title';

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence onExitComplete={handleExitComplete}>
      {kind ? (
        <motion.div
          key="legal-modal-root"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-lift will-change-transform"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2">
                <ShieldIcon className="size-5 text-brand" />
                <h2 id="legal-modal-title" className="text-base font-bold text-ink">
                  {t(titleKey)}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t('common.close')}
                className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface-2 hover:text-ink active:scale-95 sm:size-9"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-5 [touch-action:pan-y] sm:px-6 sm:py-6">
              {sections.map((section, index) => (
                <div key={index} className="space-y-2">
                  <h3 className="text-sm font-semibold text-ink">{section.heading}</h3>
                  {section.paragraphs?.map((p, i) => (
                    <p key={i} className="text-[13.5px] leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-2 space-y-1.5">
                      {section.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="flex shrink-0 justify-end border-t border-line px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-3.5">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-xl border border-line bg-surface px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-surface-2 active:scale-[0.98] sm:h-9"
              >
                {t('common.close')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

