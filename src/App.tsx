import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { I18nProvider, useI18n } from './i18n';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { ProxiesProvider } from './contexts/ProxiesContext';
import { FestiveProvider } from './contexts/FestiveContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Snowfall } from './components/christmas/Snowfall';
import { ScrollToTop } from './hooks/useScrollToTop';
import Home from './pages/Home';

function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main-content" className="skip-link">
      {t('a11y.skip')}
    </a>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <I18nProvider>
          <ThemeProvider>
            <FestiveProvider>
              <ToastProvider>
                <ProxiesProvider>
                  <SkipLink />
                  <ScrollToTop />
                  <Snowfall />
                  <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-page text-ink">
                    <Header />
                    <ErrorBoundary>
                      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/proxies" element={<Navigate to="/#proxies" replace />} />
                          <Route path="/proxies/:id" element={<Navigate to="/#proxies" replace />} />
                          <Route path="/how-it-works" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="/security" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="/faq" element={<Navigate to="/#faq" replace />} />
                          <Route path="/about" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="/privacy" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="/terms" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="/guidelines" element={<Navigate to="/#how-it-works" replace />} />
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </main>
                    </ErrorBoundary>
                    <Footer />
                  </div>
                </ProxiesProvider>
              </ToastProvider>
            </FestiveProvider>
          </ThemeProvider>
        </I18nProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
