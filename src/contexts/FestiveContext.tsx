import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'tgate-snow';

interface FestiveContextValue {
  snowEnabled: boolean;
  toggleSnow: () => void;
}

const FestiveContext = createContext<FestiveContextValue | null>(null);

function readInitialSnow(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === '0' || stored === 'false') return false;
    if (stored === '1' || stored === 'true') return true;
  } catch {
    // Ignore storage access issues in restricted browsers
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function FestiveProvider({ children }: { children: ReactNode }) {
  const [snowEnabled, setSnowEnabled] = useState<boolean>(readInitialSnow);

  const toggleSnow = useCallback(() => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const value = useMemo<FestiveContextValue>(
    () => ({ snowEnabled, toggleSnow }),
    [snowEnabled, toggleSnow],
  );

  return <FestiveContext.Provider value={value}>{children}</FestiveContext.Provider>;
}

export function useFestive(): FestiveContextValue {
  const ctx = useContext(FestiveContext);
  if (!ctx) throw new Error('useFestive must be used within FestiveProvider');
  return ctx;
}
